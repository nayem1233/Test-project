const mongoose = require('mongoose');

let mongoServer = null;

const connectDB = async () => {
    try {
        let dbUri = process.env.MONGO_URI || 'mongodb://localhost:27017/ecommerce';

        // If no MONGO_URI provided, try local MongoDB first, then fall back to in-memory MongoDB
        if (!process.env.MONGO_URI) {
            const canConnect = async () => {
                try {
                    await mongoose.connect(dbUri, { serverSelectionTimeoutMS: 3000 });
                    return true;
                } catch (err) {
                    await mongoose.disconnect().catch(() => {});
                    return false;
                }
            };

            if (await canConnect()) {
                console.log(`MongoDB Connected: ${mongoose.connection.host}`);
                return;
            }

            console.log('Local MongoDB not found, starting in-memory MongoDB...');
            const { MongoMemoryServer } = require('mongodb-memory-server');
            mongoServer = await MongoMemoryServer.create();
            dbUri = mongoServer.getUri('ecommerce');

            const conn = await mongoose.connect(dbUri);
            console.log(`MongoDB (in-memory) Connected: ${conn.connection.host}`);
            return;
        }

        const conn = await mongoose.connect(dbUri);
        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

const stopDB = async () => {
    await mongoose.disconnect().catch(() => {});
    if (mongoServer) {
        await mongoServer.stop();
        console.log('In-memory MongoDB stopped');
    }
};

module.exports = connectDB;
module.exports.stopDB = stopDB;