import dns from "dns";
dns.setDefaultResultOrder("ipv4first");
import mongoose from "mongoose";
import { dbname } from "../constants.js";

const connectDB = async () => {
    try {
        await mongoose.connect(`${process.env.MONGODB_URL}/${dbname}`);

        console.log("MongoDB connected");
    }
    catch(error) {
        console.log("MongoDB connection Error", error);
        process.exit(1);
    }
}

export default connectDB;