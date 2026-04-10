import mongoose from "mongoose";

const connectdb = async () => {
    try {
        await mongoose.connectdb(process.env.MONGO_URL)
        console.log("MongoDB connected")


    }
    catch (error) {
        console.error('DB Error:', error.message);
        process.exit(1);

    }
};

export default connectdb;