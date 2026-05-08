import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API placeholders for the features mentioned
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // Booking endpoint (could proxy to Supabase or handle logic)
  app.post("/api/bookings", async (req, res) => {
    // In a real app, logic for emails (Resend/EmailJS) would be here
    // For now, we simulate a success
    console.log("Booking received:", req.body);
    res.json({ success: true, message: "Booking request received!" });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Production serving
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
