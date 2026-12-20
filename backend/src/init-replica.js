"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongodb_1 = require("mongodb");
async function main() {
    const uri = "mongodb://127.0.0.1:27018/admin?directConnection=true";
    const client = new mongodb_1.MongoClient(uri);
    try {
        await client.connect();
        console.log("Connected to MongoDB on port 27018.");
        const adminDb = client.db("admin");
        console.log("Initiating replica set...");
        const result = await adminDb.command({
            replSetInitiate: {
                _id: "rs0",
                members: [{ _id: 0, host: "127.0.0.1:27018" }]
            }
        });
        console.log("Replica set initiation result:", result);
    }
    catch (error) {
        console.error("Failed to initiate replica set:", error);
    }
    finally {
        await client.close();
    }
}
main();
//# sourceMappingURL=init-replica.js.map