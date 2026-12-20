"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const client_1 = require("@prisma/client");
const cloudinary_1 = require("cloudinary");
const multer_1 = __importDefault(require("multer"));
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const app = (0, express_1.default)();
const prisma = new client_1.PrismaClient({});
// Middleware
app.use((0, cors_1.default)());
app.use(express_1.default.json());
// Cloudinary Configuration
cloudinary_1.v2.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});
// Multer Setup
const storage = multer_1.default.memoryStorage();
const upload = (0, multer_1.default)({ storage });
const fs = require('fs');
const path = require('path');
// ==========================================
// UPLOAD API (Cloudinary / Local Fallback)
// ==========================================
app.post("/api/upload", upload.single("image"), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: "No image file provided" });
        }
        if (process.env.CLOUDINARY_CLOUD_NAME) {
            // Cloudinary upload
            const b64 = Buffer.from(req.file.buffer).toString("base64");
            const dataURI = "data:" + req.file.mimetype + ";base64," + b64;
            const result = await cloudinary_1.v2.uploader.upload(dataURI, {
                folder: "sairamplastics/products",
                resource_type: "auto",
            });
            return res.json({
                url: result.secure_url,
                publicId: result.public_id,
                format: result.format,
                width: result.width,
                height: result.height,
            });
        }
        else {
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
    }
    catch (error) {
        console.error("Upload error:", error);
        res.status(500).json({ error: "Failed to upload image" });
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
    }
    catch (error) {
        res.status(500).json({ error: "Failed to fetch carton boxes" });
    }
});
app.post("/api/carton-boxes", async (req, res) => {
    try {
        const { name, status } = req.body;
        const carton = await prisma.cartonBox.create({
            data: { name, status: status || "active" }
        });
        res.json(carton);
    }
    catch (error) {
        res.status(500).json({ error: "Failed to create carton box" });
    }
});
app.put("/api/carton-boxes/:id", async (req, res) => {
    try {
        const { name, status } = req.body;
        const carton = await prisma.cartonBox.update({
            where: { id: req.params.id },
            data: { name, status }
        });
        res.json(carton);
    }
    catch (error) {
        res.status(500).json({ error: "Failed to update carton box" });
    }
});
app.delete("/api/carton-boxes/:id", async (req, res) => {
    try {
        await prisma.cartonBox.delete({
            where: { id: req.params.id }
        });
        res.json({ success: true });
    }
    catch (error) {
        res.status(500).json({ error: "Failed to delete carton box" });
    }
});
// ==========================================
// PRODUCTS API
// ==========================================
app.get("/api/products", async (req, res) => {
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
    }
    catch (error) {
        console.error("GET /api/products Error:", error);
        res.status(500).json({ error: "Failed to fetch products", details: String(error) });
    }
});
app.get("/api/products/:id", async (req, res) => {
    try {
        const product = await prisma.product.findUnique({
            where: { id: req.params.id },
            include: { sizes: true, colours: true, variants: true, images: true }
        });
        if (!product)
            return res.status(404).json({ error: "Product not found" });
        res.json(product);
    }
    catch (error) {
        res.status(500).json({ error: "Failed to fetch product" });
    }
});
app.post("/api/products", async (req, res) => {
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
    }
    catch (error) {
        console.error("Create product error:", error);
        res.status(500).json({ error: "Failed to create product" });
    }
});
app.delete("/api/products/:id", async (req, res) => {
    try {
        await prisma.product.delete({
            where: { id: req.params.id }
        });
        res.json({ success: true });
    }
    catch (error) {
        console.error("Delete product error:", error);
        res.status(500).json({ error: "Failed to delete product" });
    }
});
app.put("/api/products/:id", async (req, res) => {
    try {
        const { sizes = [], colours = [], images = [], applications = [], moq, featured, ...data } = req.body;
        // Core Product Update
        await prisma.product.update({
            where: { id: req.params.id },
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
        const sizeIdsToKeep = sizes.filter((s) => s.id && !s.id.startsWith("new_")).map((s) => s.id);
        await prisma.productSize.deleteMany({
            where: { productId: req.params.id, id: { notIn: sizeIdsToKeep } }
        });
        for (const s of sizes) {
            if (s.id && !s.id.startsWith("new_")) {
                await prisma.productSize.update({
                    where: { id: s.id },
                    data: { capacityValue: parseFloat(s.capacityValue), capacityUnit: s.capacityUnit, displayName: s.displayName, height: s.height ? parseFloat(s.height) : null, width: s.width ? parseFloat(s.width) : null, weight: s.weight ? parseFloat(s.weight) : null, neckSize: s.neckSize ? parseFloat(s.neckSize) : null, labelHeight: s.labelHeight ? parseFloat(s.labelHeight) : null, labelWidth: s.labelWidth ? parseFloat(s.labelWidth) : null, cartonPacking: s.cartonPacking || null }
                });
                sizeMap.set(s.id, s.id);
            }
            else {
                const created = await prisma.productSize.create({
                    data: { productId: req.params.id, capacityValue: parseFloat(s.capacityValue), capacityUnit: s.capacityUnit, displayName: s.displayName, height: s.height ? parseFloat(s.height) : null, width: s.width ? parseFloat(s.width) : null, weight: s.weight ? parseFloat(s.weight) : null, neckSize: s.neckSize ? parseFloat(s.neckSize) : null, labelHeight: s.labelHeight ? parseFloat(s.labelHeight) : null, labelWidth: s.labelWidth ? parseFloat(s.labelWidth) : null, cartonPacking: s.cartonPacking || null }
                });
                sizeMap.set(s.id, created.id);
            }
        }
        // Handle Colours Sync
        const colourMap = new Map();
        const colourIdsToKeep = colours.filter((c) => c.id && !c.id.startsWith("new_")).map((c) => c.id);
        await prisma.productColour.deleteMany({
            where: { productId: req.params.id, id: { notIn: colourIdsToKeep } }
        });
        for (const c of colours) {
            if (c.id && !c.id.startsWith("new_")) {
                await prisma.productColour.update({
                    where: { id: c.id },
                    data: { name: c.name, hex: c.hex }
                });
                colourMap.set(c.id, c.id);
            }
            else {
                const created = await prisma.productColour.create({
                    data: { productId: req.params.id, name: c.name, hex: c.hex }
                });
                colourMap.set(c.id, created.id);
            }
        }
        // Helper to validate MongoDB ObjectId
        const isValidObjectId = (id) => /^[0-9a-fA-F]{24}$/.test(id);
        // Handle Variants Matrix Sync
        const { variants = [] } = req.body;
        const variantMap = new Map();
        const variantIdsToKeep = variants.filter((v) => v.id && !v.id.startsWith("new_")).map((v) => v.id);
        await prisma.productVariant.deleteMany({
            where: { productId: req.params.id, id: { notIn: variantIdsToKeep } }
        });
        for (const v of variants) {
            const realSizeId = sizeMap.get(v.sizeId) || v.sizeId;
            const realColourId = colourMap.get(v.colourId) || v.colourId;
            if (!realSizeId || !realColourId)
                continue;
            let createdId;
            if (v.id && !v.id.startsWith("new_")) {
                await prisma.productVariant.update({
                    where: { id: v.id },
                    data: { sizeId: realSizeId, colourId: realColourId, sku: v.sku, available: v.available !== false, moqOverride: v.moqOverride ? parseInt(v.moqOverride) : null }
                });
                createdId = v.id;
            }
            else {
                const created = await prisma.productVariant.create({
                    data: { productId: req.params.id, sizeId: realSizeId, colourId: realColourId, sku: v.sku, available: v.available !== false, moqOverride: v.moqOverride ? parseInt(v.moqOverride) : null }
                });
                createdId = created.id;
            }
            variantMap.set(v.id, createdId);
            // Map composite key as well so image variant bindings resolve correctly
            variantMap.set(`${v.sizeId}_${v.colourId}`, createdId);
        }
        // Handle Images Sync
        const imageIdsToKeep = images.filter((i) => i.id && !i.id.startsWith("new_")).map((i) => i.id);
        await prisma.productImage.deleteMany({
            where: { productId: req.params.id, id: { notIn: imageIdsToKeep } }
        });
        for (let i = 0; i < images.length; i++) {
            const img = images[i];
            let realVariantId = img.variantId ? (variantMap.get(img.variantId) || img.variantId) : null;
            let realSizeId = img.sizeId ? (sizeMap.get(img.sizeId) || img.sizeId) : null;
            // Safety: set to null if not a valid MongoDB ObjectId
            if (realVariantId && !isValidObjectId(realVariantId))
                realVariantId = null;
            if (realSizeId && !isValidObjectId(realSizeId))
                realSizeId = null;
            if (img.id && !img.id.startsWith("new_")) {
                await prisma.productImage.update({
                    where: { id: img.id },
                    data: { isPrimary: i === 0, displayOrder: i, storagePath: img.storagePath, url: img.url, alt: img.alt, variantId: realVariantId, sizeId: realSizeId }
                });
            }
            else {
                await prisma.productImage.create({
                    data: { productId: req.params.id, isPrimary: i === 0, displayOrder: i, storagePath: img.storagePath, url: img.url, alt: img.alt, variantId: realVariantId, sizeId: realSizeId }
                });
            }
        }
        const updatedProduct = await prisma.product.findUnique({
            where: { id: req.params.id },
            include: { sizes: true, colours: true, variants: true, images: true }
        });
        res.json(updatedProduct);
    }
    catch (error) {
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
        const isValidObjectId = (id) => typeof id === 'string' && /^[0-9a-fA-F]{24}$/.test(id);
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
    }
    catch (error) {
        console.error("Inquiry submission error:", error);
        res.status(500).json({ error: "Failed to submit inquiry" });
    }
});
// Admin Route: Get Inquiries
app.get("/api/admin/inquiries", async (req, res) => {
    try {
        const inquiries = await prisma.inquiry.findMany({
            orderBy: { createdAt: "desc" }
        });
        res.json(inquiries);
    }
    catch (error) {
        res.status(500).json({ error: "Failed to fetch inquiries" });
    }
});
// Admin Route: Update Inquiry Status
app.put("/api/admin/inquiries/:id/status", async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;
        const inquiry = await prisma.inquiry.update({
            where: { id },
            data: { status }
        });
        res.json(inquiry);
    }
    catch (error) {
        res.status(500).json({ error: "Failed to update status" });
    }
});
// ==========================================
// AUTH & USERS API
// ==========================================
app.post("/api/auth/oauth", async (req, res) => {
    try {
        const { email, name, image, mainAdminEmail } = req.body;
        let user = await prisma.user.findUnique({ where: { email } });
        if (!user) {
            // Auto-approve the main admin
            const role = email === mainAdminEmail ? "superadmin" : "pending";
            user = await prisma.user.create({
                data: { email, name, image, role }
            });
        }
        else {
            // Update name/image if changed
            user = await prisma.user.update({
                where: { email },
                data: { name, image }
            });
        }
        res.json(user);
    }
    catch (error) {
        console.error("OAuth login error:", error);
        res.status(500).json({ error: "Failed to authenticate" });
    }
});
app.get("/api/users/by-email", async (req, res) => {
    try {
        const { email } = req.query;
        if (!email)
            return res.status(400).json({ error: "Email required" });
        const user = await prisma.user.findUnique({ where: { email: String(email) } });
        if (!user)
            return res.status(404).json({ error: "User not found" });
        res.json(user);
    }
    catch (error) {
        res.status(500).json({ error: "Failed to fetch user" });
    }
});
app.get("/api/users", async (req, res) => {
    try {
        const users = await prisma.user.findMany({
            orderBy: { createdAt: "desc" }
        });
        res.json(users);
    }
    catch (error) {
        res.status(500).json({ error: "Failed to fetch users" });
    }
});
app.put("/api/users/:id/role", async (req, res) => {
    try {
        const { role } = req.body;
        const user = await prisma.user.update({
            where: { id: req.params.id },
            data: { role }
        });
        res.json(user);
    }
    catch (error) {
        res.status(500).json({ error: "Failed to update role" });
    }
});
const PORT = process.env.PORT || 8081;
app.listen(PORT, () => {
    console.log(`Backend server running on port ${PORT}`);
});
//# sourceMappingURL=index.js.map