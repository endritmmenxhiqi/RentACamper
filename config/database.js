import mongoose from "mongoose";

const connectDatabase = async () => {
  try {
    const connectionString = process.env.MONGODB_URI;

    if (!connectionString) {
      throw new Error("MONGODB_URI is not defined in environment variables");
    }

    await mongoose.connect(connectionString);

    console.log("✅ MongoDB Connected Successfully");

    // Opsionale: eventet e lidhjes për debug
    mongoose.connection.on("connected", () => {
      console.log("✅ Mongoose default connection is open");
    });

    mongoose.connection.on("error", (err) => {
      console.error("❌ Mongoose default connection has error: " + err);
    });

    mongoose.connection.on("disconnected", () => {
      console.warn("⚠️ Mongoose default connection is disconnected");
    });

    // Ndërpresja e procesit, lidhja mbyllet si duhet
    process.on("SIGINT", async () => {
      await mongoose.connection.close();
      console.log("⚠️ Mongoose default connection is disconnected due to app termination");
      process.exit(0);
    });
  } catch (error) {
    console.error("❌ MongoDB Connection Failed:");
    console.error(error.message);
    process.exit(1);
  }
};

export default connectDatabase;
