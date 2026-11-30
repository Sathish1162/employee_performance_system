
require('dotenv').config()

const express = require('express')
const cors = require('cors')
const prisma = require('./config/prisma')

const app = express()

app.use(cors({
  origin: 'http://localhost:5173'
}))

app.use(express.json())

app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to WorkforceIQ API',
    status: 'Backend is running successfully'
  })
})

app.get('/db-check', async (req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`

    res.json({
      message: 'PostgreSQL connected successfully!',
      database: 'workforceiq',
      status: 'Connected'
    })
  } catch (error) {
    console.error('Database connection failed:', error.message)

    res.status(500).json({
      message: 'Database connection failed',
      status: 'Error'
    })
  }
})

const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
  console.log(`WorkforceIQ server running on port ${PORT}`)
})
