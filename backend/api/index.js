import app from '../app.js'
import { connectDB } from '../utils/db.js'

// Vercel entry point. Every request (see vercel.json rewrite) lands here:
// make sure MongoDB is connected, then hand the request to the Express app.
export default async function handler(req, res) {
  try {
    await connectDB()
  } catch (err) {
    console.error('MongoDB connection failed:', err.message)
    return res.status(500).json({ error: 'Database connection failed' })
  }
  return app(req, res)
}
