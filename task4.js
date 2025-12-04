import express from 'express'

const app = express()
app.use(express.json())

const users = [
  {
    id: 1,
    username: 'adminUser',
    role: 'admin',
  },
  {
    id: 2,
    username: 'regularUser',
    role: 'user',
  },
]

app.use((req, res, next) => {
  req.user = users[0]
  next()
})

function requireAdmin(req, res, next) {
  if (req.user.role !== 'admin') {
    return res.status(403).send('Доступ запрещён. Нужна роль admin.')
  }
  next()
}

app.get('/admin', requireAdmin, (req, res) => {
  res.send('Добро пожаловать, администратор!')
})

app.listen(3000, () => {
  console.log('Server running on port 3000')
})
