import mongoose from 'mongoose'

// Serverless functions can be frozen and reused between requests, and many
// instances can run at once. Caching the connection promise on `globalThis`
// means a warm instance reuses its existing connection instead of opening a
// brand-new one per request (which would quickly exhaust Atlas's free-tier
// connection limit).
let cached = globalThis._mongooseCache
if (!cached) cached = globalThis._mongooseCache = { conn: null, promise: null }

export async function connectDB() {
  if (cached.conn) return cached.conn

  if (!process.env.MONGODB_URI) {
    throw new Error('MONGODB_URI is not set')
  }

  if (!cached.promise) {
    cached.promise = mongoose
      .connect(process.env.MONGODB_URI, {
        serverSelectionTimeoutMS: 8000, // fail fast instead of hanging until the function times out
        maxPoolSize: 5,
      })
      .then((m) => m)
      .catch((err) => {
        cached.promise = null // allow a retry on the next request
        throw err
      })
  }

  cached.conn = await cached.promise
  return cached.conn
}
