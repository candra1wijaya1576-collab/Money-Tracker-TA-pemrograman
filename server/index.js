
import { Hono } from 'hono'
import { cors } from 'hono/cors'

const app = new Hono()

app.use(
  '/api/*',
  cors({
    origin: 'http://localhost:5173',
    allowMethods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowHeaders: ['Content-Type', 'Authorization'],
  })
)

app.get('/', (c) => {
  return c.json({
    success: true,
    message: 'MoneyTrack Backend berhasil dijalankan!',
  })
})

app.get('/api/test', (c) => {
  return c.json({
    success: true,
    message: 'API MoneyTrack berjalan!',
  })
})

export default app
