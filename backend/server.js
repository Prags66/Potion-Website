import 'dotenv/config'
import { connectDB } from './utils/db.js'
import app from './app.js'

// Local development only. On Vercel, api/index.js is the entry point instead.
const PORT = process.env.PORT || 5000

connectDB()
  .then(() => {
    console.log('Connected to MongoDB')
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`))
  })
  .catch((err) => {
    console.error('MongoDB connection failed:', err.message)
    process.exit(1)
  })
