import express from "express";
import cors from "cors";
import { PrismaClient } from "@prisma/client";
import { v2 as cloudinary } from "cloudinary";
import multer from "multer";
import dotenv from "dotenv";
import crypto from "crypto";
import jwt from "jsonwebtoken";
import helmet from "helmet";
import rateLimit from "express-rate-limit";

dotenv.config({ path: require("path").resolve(__dirname, "../.env"), override: true });

const app = express();
const prisma = new PrismaClient({});

// Middleware
app.disable("x-powered-by");
app.use(helmet());
const allowedOrigins = process.env.ALLOWED_ORIGINS ? process.env.ALLOWED_ORIGINS.split(",") : ["http://localhost:3000", "http://localhost:3001"];
app.use(cors({
  origin: function(origin, callback) {
    if (!origin || allowedOrigins.indexOf(origin) !== -1) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true
}));
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true, limit: '1mb' }));

const jwtSecret = process.env.JWT_SECRET;

type AuthUser = { id: string; email: string; role: string };

async function requireAuth(req: express.Request, res: express.Response, next: express.NextFunction) {
  if (!jwtSecret) return res.status(503).json({ error: "Server authentication is not configured" });
  const header = req.header("authorization");
  if (!header?.startsWith("Bearer ")) return res.status(401).json({ error: "Authentication required" });

  try {
    const payload = jwt.verify(header.slice(7), jwtSecret) as jwt.JwtPayload;
    if (typeof payload.sub !== "string") return res.status(401).json({ error: "Invalid authentication token" });
    const user = await prisma.user.findUnique({ where: { id: payload.sub } });
    if (!user) return res.status(401).json({ error: "Invalid authentication token" });
    (req as express.Request & { authUser?: AuthUser }).authUser = { id: user.id, email: user.email, role: user.role };
    next();
  } catch {
    return res.status(401).json({ error: "Invalid or expired authentication token" });
  }
}

function requireAdmin(req: express.Request, res: express.Response, next: express.NextFunction) {
  const user = (req as express.Request & { authUser?: AuthUser }).authUser;
  if (!user || !["admin", "superadmin"].includes(user.role)) return res.status(403).json({ error: "Administrator access required" });
  next();
}

function requireSuperadmin(req: express.Request, res: express.Response, next: express.NextFunction) {
  const user = (req as express.Request & { authUser?: AuthUser }).authUser;
  if (!user || user.role !== "superadmin") return res.status(403).json({ error: "Super administrator access required" });
  next();
}

const loginLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 10, standardHeaders: "draft-8", legacyHeaders: false });

// Cloudinary Configuration
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME as string,
  api_key: process.env.CLOUDINARY_API_KEY as string,
  api_secret: process.env.CLOUDINARY_API_SECRET as string,
});

// Multer Setup
const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_req, file, callback) => {
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.mimetype)) {
      callback(new Error("Only JPEG, PNG, and WebP images are allowed"));
      return;
    }
    callback(null, true);
  },
});
const fs = require('fs');
const path = require('path');

// ==========================================
// UPLOAD API (Cloudinary / Local Fallback)
// ==========================================
app.post("/api/upload", requireAuth, requireAdmin, upload.single("image"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No image file provided" });
    }

    if (process.env.CLOUDINARY_CLOUD_NAME) {
      // Cloudinary upload
      // Cloudinary upload using stream for better performance/reliability
      const result: any = await new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { folder: "sairamplastics/products", resource_type: "auto" },
          (error, result) => {
            if (error) reject(error);
            else resolve(result);
          }
        );
        stream.end(req.file!.buffer);
      });

      return res.json({
        url: result.secure_url,
        publicId: result.public_id,
        format: result.format,
        width: result.width,
        height: result.height,
        resource_type: result.resource_type,
      });
    } else {
      // Local Fallback
      const publicDir = path.join(__dirname, "../../app/public/uploads");
      if (!fs.existsSync(publicDir)) {
        fs.mkdirSync(publicDir, { recursive: true });
      }
      
      const filename = `${Date.now()}-${Math.round(Math.random() * 1E9)}${path.extname(req.file.originalname) || '.png'}`;
      const filepath = path.join(publicDir, filename);
      
      fs.writeFileSync(filepath, req.file.buffer);
      
      return res.json({
        url: `/uploads/${filename}`,
        publicId: `local_${filename}`,
        format: 'local',
      });
    }
  } catch (error: any) {
    console.error("Upload error:", error);
    res.status(500).json({ error: "Failed to upload image", details: error.message || String(error) });
  }
});

// ==========================================
// CARTON BOXES API
// ==========================================
app.get("/api/carton-boxes", async (req, res) => {
  try {
    const cartons = await prisma.cartonBox.findMany({
      orderBy: { createdAt: "desc" }
    });
    res.json(cartons);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch carton boxes" });
  }
});

app.post("/api/carton-boxes", requireAuth, requireAdmin, async (req, res) => {
  try {
    const { name, length, width, height, status } = req.body;
    const carton = await prisma.cartonBox.create({
      data: { name, length, width, height, status: status || "active" }
    });
    res.json(carton);
  } catch (error) {
    res.status(500).json({ error: "Failed to create carton box" });
  }
});

app.put("/api/carton-boxes/:id", requireAuth, requireAdmin, async (req, res) => {
  try {
    const { name, length, width, height, status } = req.body;
    const carton = await prisma.cartonBox.update({
      where: { id: req.params.id as string },
      data: { name, length, width, height, status }
    });
    res.json(carton);
  } catch (error) {
    res.status(500).json({ error: "Failed to update carton box" });
  }
});

app.delete("/api/carton-boxes/:id", requireAuth, requireAdmin, async (req, res) => {
  try {
    await prisma.cartonBox.delete({
      where: { id: req.params.id as string }
    });
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete carton box" });
  }
});

// ==========================================
// PRODUCTS API
// ==========================================
app.get("/api/products", (req, res, next) => {
  if (req.query.all) return requireAuth(req, res, () => requireAdmin(req, res, next));
  next();
}, async (req, res) => {
  try {
    const { all } = req.query;
    const products = await prisma.product.findMany({
      where: all ? undefined : { status: "active" },
      include: {
        sizes: true,
        colours: true,
        variants: true,
        images: true,
      },
      orderBy: { createdAt: "desc" }
    });
    res.json(products);
  } catch (error) {
    console.error("GET /api/products Error:", error);
    res.status(500).json({ error: "Failed to fetch products", details: String(error) });
  }
});

app.get("/api/products/:id", async (req, res) => {
  try {
    const product = await prisma.product.findUnique({
      where: { id: req.params.id as string },
      include: { sizes: true, colours: true, variants: true, images: true }
    });
    if (!product) return res.status(404).json({ error: "Product not found" });
    res.json(product);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch product" });
  }
});

app.post("/api/products", requireAuth, requireAdmin, async (req, res) => {
  try {
    const { publicName, slug, internalName } = req.body;
    const product = await prisma.product.create({
      data: {
        publicName,
        slug,
        internalName,
        status: "draft"
      },
    });
    res.json(product);
  } catch (error) {
    console.error("Create product error:", error);
    res.status(500).json({ error: "Failed to create product" });
  }
});

app.delete("/api/products/:id", requireAuth, requireAdmin, async (req, res) => {
  try {
    await prisma.product.delete({
      where: { id: req.params.id as string }
    });
    res.json({ success: true });
  } catch (error) {
    console.error("Delete product error:", error);
    res.status(500).json({ error: "Failed to delete product" });
  }
});

app.put("/api/products/:id", requireAuth, requireAdmin, async (req, res) => {
  try {
    const { sizes = [], colours = [], images = [], applications = [], moq, featured, ...data } = req.body;
    
    // Core Product Update
    await prisma.product.update({
      where: { id: req.params.id as string },
      data: {
        publicName: data.publicName,
        slug: data.slug,
        internalName: data.internalName,
        sku: data.sku,
        category: data.category,
        shape: data.shape,
        material: data.material,
        neckType: data.neckType,
        capType: data.capType,
        shortDesc: data.shortDesc,
        longDesc: data.longDesc,
        status: data.status,
        seoTitle: data.seoTitle,
        seoDesc: data.seoDesc,
        moq: moq ? parseInt(moq.toString()) : null,
        featured: featured === true || featured === "true",
        applications: Array.isArray(applications) ? applications : [],
      }
    });

    // Handle Sizes Sync
    const sizeMap = new Map();
    const sizeIdsToKeep = sizes.filter((s: any) => s.id && !s.id.startsWith("new_")).map((s: any) => s.id);
    await prisma.productSize.deleteMany({
      where: { productId: req.params.id as string, id: { notIn: sizeIdsToKeep } }
    });
    for (const s of sizes) {
      if (s.id && !s.id.startsWith("new_")) {
        await prisma.productSize.update({
          where: { id: s.id },
          data: { capacityValue: parseFloat(s.capacityValue), capacityUnit: s.capacityUnit, displayName: s.displayName, height: s.height ? parseFloat(s.height) : null, width: s.width ? parseFloat(s.width) : null, weight: s.weight ? parseFloat(s.weight) : null, neckSize: s.neckSize ? parseFloat(s.neckSize) : null, labelHeight: s.labelHeight ? parseFloat(s.labelHeight) : null, labelWidth: s.labelWidth ? parseFloat(s.labelWidth) : null, cartonPacking: s.cartonPacking || null }
        });
        sizeMap.set(s.id, s.id);
      } else {
        const created = await prisma.productSize.create({
          data: { productId: req.params.id as string, capacityValue: parseFloat(s.capacityValue), capacityUnit: s.capacityUnit, displayName: s.displayName, height: s.height ? parseFloat(s.height) : null, width: s.width ? parseFloat(s.width) : null, weight: s.weight ? parseFloat(s.weight) : null, neckSize: s.neckSize ? parseFloat(s.neckSize) : null, labelHeight: s.labelHeight ? parseFloat(s.labelHeight) : null, labelWidth: s.labelWidth ? parseFloat(s.labelWidth) : null, cartonPacking: s.cartonPacking || null }
        });
        sizeMap.set(s.id, created.id);
      }
    }

    // Handle Colours Sync
    const colourMap = new Map();
    const colourIdsToKeep = colours.filter((c: any) => c.id && !c.id.startsWith("new_")).map((c: any) => c.id);
    await prisma.productColour.deleteMany({
      where: { productId: req.params.id as string, id: { notIn: colourIdsToKeep } }
    });
    for (const c of colours) {
      if (c.id && !c.id.startsWith("new_")) {
        await prisma.productColour.update({
          where: { id: c.id },
          data: { name: c.name, hex: c.hex }
        });
        colourMap.set(c.id, c.id);
      } else {
        const created = await prisma.productColour.create({
          data: { productId: req.params.id as string, name: c.name, hex: c.hex }
        });
        colourMap.set(c.id, created.id);
      }
    }

    // Helper to validate MongoDB ObjectId
    const isValidObjectId = (id: string) => /^[0-9a-fA-F]{24}$/.test(id);

    // Handle Variants Matrix Sync
    const { variants = [] } = req.body;
    const variantMap = new Map();
    const variantIdsToKeep = variants.filter((v: any) => v.id && !v.id.startsWith("new_")).map((v: any) => v.id);
    await prisma.productVariant.deleteMany({
      where: { productId: req.params.id as string, id: { notIn: variantIdsToKeep } }
    });
    for (const v of variants) {
      const realSizeId = sizeMap.get(v.sizeId) || v.sizeId;
      const realColourId = colourMap.get(v.colourId) || v.colourId;
      if (!realSizeId || !realColourId) continue;
      
      let createdId;
      if (v.id && !v.id.startsWith("new_")) {
        await prisma.productVariant.update({
          where: { id: v.id },
          data: { sizeId: realSizeId, colourId: realColourId, sku: v.sku, available: v.available !== false, moqOverride: v.moqOverride ? parseInt(v.moqOverride) : null }
        });
        createdId = v.id;
      } else {
        const created = await prisma.productVariant.create({
          data: { productId: req.params.id as string, sizeId: realSizeId, colourId: realColourId, sku: v.sku, available: v.available !== false, moqOverride: v.moqOverride ? parseInt(v.moqOverride) : null }
        });
        createdId = created.id;
      }
      variantMap.set(v.id, createdId);
      // Map composite key as well so image variant bindings resolve correctly
      variantMap.set(`${v.sizeId}_${v.colourId}`, createdId);
    }

    // Handle Images Sync
    const imageIdsToKeep = images.filter((i: any) => i.id && !i.id.startsWith("new_")).map((i: any) => i.id);
    await prisma.productImage.deleteMany({
      where: { productId: req.params.id as string, id: { notIn: imageIdsToKeep } }
    });
    for (let i = 0; i < images.length; i++) {
      const img = images[i];
      let realVariantIds = [];
      if (Array.isArray(img.variantIds)) {
        realVariantIds = img.variantIds.map((vid: string) => {
          let id = variantMap.get(vid) || vid;
          return isValidObjectId(id) ? id : null;
        }).filter((id: string | null) => id !== null);
      }
      let realSizeId = img.sizeId ? (sizeMap.get(img.sizeId) || img.sizeId) : null;
      
      // Safety: set to null if not a valid MongoDB ObjectId
      if (realSizeId && !isValidObjectId(realSizeId)) realSizeId = null;
      
      if (img.id && !img.id.startsWith("new_")) {
        await prisma.productImage.update({
          where: { id: img.id },
          data: { isPrimary: i === 0, displayOrder: i, storagePath: img.storagePath, url: img.url, alt: img.alt, variantIds: realVariantIds, sizeId: realSizeId, format: img.format }
        });
      } else {
        await prisma.productImage.create({
          data: { productId: req.params.id as string, isPrimary: i === 0, displayOrder: i, storagePath: img.storagePath, url: img.url, alt: img.alt, variantIds: realVariantIds, sizeId: realSizeId, format: img.format }
        });
      }
    }

    const updatedProduct = await prisma.product.findUnique({
      where: { id: req.params.id as string },
      include: { sizes: true, colours: true, variants: true, images: true }
    });
    res.json(updatedProduct);
  } catch (error) {
    console.error("Update error:", error);
    res.status(500).json({ error: "Failed to update product" });
  }
});


// ==========================================
// INQUIRIES API
// ==========================================

// Public Route: Submit Inquiry
app.post("/api/inquiries", async (req, res) => {
  try {
    const { productId, variantId, quantity, name, phone, company, notes, sizeSnapshot, colourSnapshot } = req.body;
    
    const isValidObjectId = (id: any) => typeof id === 'string' && /^[0-9a-fA-F]{24}$/.test(id);
    const cleanProductId = isValidObjectId(productId) ? productId : null;
    const cleanVariantId = isValidObjectId(variantId) ? variantId : null;

    const inquiry = await prisma.inquiry.create({
      data: {
        productId: cleanProductId,
        variantId: cleanVariantId,
        quantity: quantity ? parseInt(quantity.toString()) : null,
        name,
        phone,
        company,
        notes,
        sizeSnapshot,
        colourSnapshot,
        status: "New"
      }
    });
    res.json(inquiry);
  } catch (error) {
    console.error("Inquiry submission error:", error);
    res.status(500).json({ error: "Failed to submit inquiry" });
  }
});

// Admin Route: Get Inquiries
app.get("/api/admin/inquiries", requireAuth, requireAdmin, async (req, res) => {
  try {
    const inquiries = await prisma.inquiry.findMany({
      orderBy: { createdAt: "desc" }
    });
    res.json(inquiries);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch inquiries" });
  }
});

// Admin Route: Update Inquiry Status
app.put("/api/admin/inquiries/:id/status", requireAuth, requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    
    const inquiry = await prisma.inquiry.update({
      where: { id: id as string },
      data: { status }
    });
    res.json(inquiry);
  } catch (error) {
    res.status(500).json({ error: "Failed to update status" });
  }
});
// ==========================================
// AUTH & USERS API
// ==========================================

// Password helpers
function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.pbkdf2Sync(password, salt, 600000, 64, "sha512").toString("hex");
  return `${salt}:${hash}`;
}

function verifyPassword(password: string, storedValue: string): boolean {
  if (!storedValue || !storedValue.includes(":")) return false;
  const [salt, originalHash] = storedValue.split(":");
  if (!salt || !originalHash) return false;
  const hash = crypto.pbkdf2Sync(password, salt, 600000, 64, "sha512").toString("hex");
  return hash === originalHash;
}

app.post("/api/auth/register", async (req, res) => {
  try {
    const { email, password, name } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: "Email and password are required" });
    }

    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ error: "User already exists with this email" });
    }

    const hashedPassword = hashPassword(password);
    const mAdminEmail = process.env.MAIN_ADMIN_EMAIL;
    const role = mAdminEmail && String(email).toLowerCase() === mAdminEmail.toLowerCase() ? "superadmin" : "pending";

    const user = await prisma.user.create({
      data: {
        email,
        name: name || null,
        password: hashedPassword,
        role
      }
    });

    const { password: _, ...userWithoutPassword } = user;
    res.json(userWithoutPassword);
  } catch (error) {
    console.error("Register error:", error);
    res.status(500).json({ error: "Failed to register user" });
  }
});

app.post("/api/auth/login", loginLimiter, async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: "Email and password are required" });
    }

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user || !user.password) {
      return res.status(401).json({ error: "Invalid email or password" });
    }

    const isValid = verifyPassword(password, user.password);
    if (!isValid) {
      return res.status(401).json({ error: "Invalid email or password" });
    }

    if (!jwtSecret) return res.status(503).json({ error: "Server authentication is not configured" });
    const { password: _, ...userWithoutPassword } = user;
    const accessToken = jwt.sign({ role: user.role, email: user.email }, jwtSecret, { subject: user.id, expiresIn: "8h" });
    res.json({ ...userWithoutPassword, accessToken });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ error: "Failed to log in" });
  }
});
app.post("/api/auth/oauth", async (req, res) => {
  try {
    const { email, name, image } = req.body;
    if (!email) return res.status(400).json({ error: "Email is required" });
    let user = await prisma.user.findUnique({ where: { email } });
    
    if (!user) {
      const mAdminEmail = process.env.MAIN_ADMIN_EMAIL;
      const role = mAdminEmail && String(email).toLowerCase() === mAdminEmail.toLowerCase() ? "superadmin" : "pending";
      user = await prisma.user.create({
        data: { email, name, image, role }
      });
    } else {
      // Update name/image if changed
      user = await prisma.user.update({
        where: { email },
        data: { name, image }
      });
    }
    const { password: _, ...safeUser } = user;
    res.json(safeUser);
  } catch (error) {
    console.error("OAuth login error:", error);
    res.status(500).json({ error: "Failed to authenticate" });
  }
});

app.get("/api/users/by-email", requireAuth, requireAdmin, async (req, res) => {
  try {
    const { email } = req.query;
    if (!email) return res.status(400).json({ error: "Email required" });
    const user = await prisma.user.findUnique({ where: { email: String(email) } });
    if (!user) return res.status(404).json({ error: "User not found" });
    const { password: _, ...safeUser } = user;
    res.json(safeUser);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch user" });
  }
});

app.get("/api/users", requireAuth, requireAdmin, async (req, res) => {
  try {
    const users = await prisma.user.findMany({
      orderBy: { createdAt: "desc" }
    });
    res.json(users.map(({ password: _, ...user }) => user));
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch users" });
  }
});

app.put("/api/users/:id/role", requireAuth, requireSuperadmin, async (req, res) => {
  try {
    const { role } = req.body;
    if (!["pending", "admin", "superadmin"].includes(role)) return res.status(400).json({ error: "Invalid role" });
    const authUser = (req as express.Request & { authUser?: AuthUser }).authUser;
    if (req.params.id === authUser?.id) return res.status(400).json({ error: "You cannot change your own role" });
    const user = await prisma.user.update({
      where: { id: req.params.id as string },
      data: { role }
    });
    const { password: _, ...safeUser } = user;
    res.json(safeUser);
  } catch (error) {
    res.status(500).json({ error: "Failed to update role" });
  }
});

// --- LEADS ---
app.post("/api/leads", async (req, res) => {
  try {
    const { name, phone, source } = req.body;
    if (!name || !phone) return res.status(400).json({ error: "Name and Phone are required" });

    const lead = await prisma.lead.create({
      data: { name, phone, source: source || "Popup" }
    });
    res.status(201).json(lead);
  } catch (error) {
    console.error("Failed to create lead:", error);
    res.status(500).json({ error: "Failed to create lead" });
  }
});

app.get("/api/admin/leads", requireAuth, requireAdmin, async (req, res) => {
  try {
    const leads = await prisma.lead.findMany({
      orderBy: { createdAt: "desc" }
    });
    res.json(leads);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch leads" });
  }
});

const PORT = process.env.PORT || 8081;
app.listen(PORT, () => {
  console.log(`Backend server running on port ${PORT}`);
});

