import mongoose from "mongoose";
import dns from "dns";

dns.setServers(["8.8.8.8", "1.1.1.1"]);


const dataconnect = async () => {
    const URL = process.env.MONGO_URI;

    if (!URL || URL.includes("...")) {
        console.warn("Database connection skipped: MONGO_URI is not set or contains the default placeholder in .env file.");
        return;
    }

    console.log("Connecting to database...");
    
    try {
        await mongoose.connect(URL);
        console.log("Database connected successfully");
    } catch (error) {
        console.error("Database connection failed:", error);
    }
}

export default dataconnect;
