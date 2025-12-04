import express from 'express'
import bcrypt from 'bcrypt'

const app = express()
app.use(express.json())

let users = [
  {
    id: 1,
    username: 'admin',
    email: 'admin@example.com',
    password: await bcrypt.hash('admin123', 10),
  },
  {
    id: 2,
    username: 'user',
    email: 'user@example.com',
    password: await bcrypt.hash('password', 10),
  },
]

app.use((req, res, next) => {
  req.user = { id: 1 }
  next()
})

app.post('/delete-account', async (req, res) => {
  const { password } = req.body

  const user = users.find((u) => u.id === req.user.id)
  if (!user) return res.status(404).send('Пользователь не найден')

  const isValid = await bcrypt.compare(password, user.password)
  if (!isValid) {
    return res.status(400).send('Неверный пароль')
  }

  users = users.filter((u) => u.id !== user.id)

  res.send('Аккаунт успешно удалён')
})

app.listen(3000, () => {
  console.log('Server started on port 3000')
})
