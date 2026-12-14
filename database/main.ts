import mongoose from "mongoose";

const OPTIONS = {
    serverSelectionTimeoutMS: 8000,
    maxPoolSize: 10,
    autoIndex: process.env.NODE_ENV !== 'production', // build indexes yourself in prod
};

export async function connectDb() {
    const uri = process.env.MONGODB_URI; // or whatever key your config uses
    if (!uri) throw new Error('MongoDB URI is not set');

    // already connected or connecting, don't open a second connection
    if (mongoose.connection.readyState === 1 || mongoose.connection.readyState === 2) {
        return mongoose.connection;
    }

    await mongoose.connect(uri, OPTIONS);
    console.log(`MongoDB connected (${mongoose.connection.name})`);
    return mongoose.connection;
}

export async function disconnectDb() {
    if (mongoose.connection.readyState === 0) return;
    await mongoose.disconnect();
    console.log('MongoDB disconnected');
}
