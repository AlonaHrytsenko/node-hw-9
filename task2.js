import express from 'express'
import bcrypt from 'bcrypt'

const app = express()
app.use(express.json())

const users = [
  {
    id: 1,
    username: 'admin',
    email: 'admin@example.com',
    password: await bcrypt.hash('admin123', 10),
    mustChangePassword: true,
  },
]
let idCounter = 2

app.post('/login', async (req, res) => {
  const { email, password } = req.body

  const user = users.find((u) => u.email === email)
  if (!user) return res.status(400).send('Пользователь не найден')

  const validPass = await bcrypt.compare(password, user.password)
  if (!validPass) {
    return res.status(400).send('Неверный пароль')
  }

  if (user.mustChangePassword) {
    return res.status(403).json({
      message: 'Вы должны сменить пароль перед продолжением',
      action: '/change-password',
    })
  }

  res.send('Успешный вход')
})

app.post('/change-password', async (req, res) => {
  const { email, newPassword } = req.body

  const user = users.find((u) => u.email === email)
  if (!user) return res.status(400).send('Пользователь не найден')

  const hashed = await bcrypt.hash(newPassword, 10)

  user.password = hashed
  user.mustChangePassword = false

  res.send('Пароль успешно изменён')
})

app.listen(3000, () => {
  console.log('Server started on port 3000')
})
