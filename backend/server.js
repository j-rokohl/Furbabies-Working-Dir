// INSTRUCTIONS
// server.js only starts the server. The server runs on port 3000 or an environment variable.

import dns from "node:dns/promises"; // To connect to phone
dns.setServers(["1.1.1.1", "8.8.8.8"]); // To connect to phone

import app from "./app.js";
import { connectDatabase } from "./data/mongoClient.js";

const PORT = process.env.PORT ?? 3000;

async function startServer() {
  try {
    await connectDatabase();
    // Start server
    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("could not start the application:", error.message);
    process.exit(1);
  }
}

startServer();