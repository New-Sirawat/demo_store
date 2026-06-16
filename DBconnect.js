import mongoose from "mongoose";
import dns from "dns";

dns.setServers(["8.8.8.8", "1.1.1.1"]);


const dataconnect = async () => {
    const URL = process.env.CONNECTION_STRING
    console.log("Connecting to database...")
    
    try {
        await mongoose.connect(URL)
        console.log("Database connected successfully")
    } catch (error) {
        console.log("Database connection failed ", error)
    }
}

export default dataconnect;
