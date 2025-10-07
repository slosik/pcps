import express from "express"
import cors from "cors"
import { config } from "./config/index.mjs"
import { supportHandler } from "./routes/support.mjs"
import { contactHandler } from "./routes/contact.mjs"

const app = express()

// Middleware
app.use(cors())
app.use(express.json())

// Routes
app.post("/api/support", supportHandler)
app.post("/api/contact", contactHandler)

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.status(200).json({ status: "ok", timestamp: new Date().toISOString() })
})

// Start server
app.listen(config.port, () => {
  console.log(`[API] Listening on http://localhost:${config.port}`)
})
