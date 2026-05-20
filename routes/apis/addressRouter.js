import express from 'express'

const router = express.Router()

// rota simples só pra não quebrar o projeto
router.get('/', (req, res) => {
  return res.json({ message: 'Address route working' })
})

export default router