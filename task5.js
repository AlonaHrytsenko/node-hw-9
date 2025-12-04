import express from 'express'
import bcrypt from 'bcrypt'

const app = express()
app.use(express.json())

let users = [
  {
    id: 1,
    username: 'adminUser',
    email: 'admin@example.com',
    password: await bcrypt.hash('admin123', 10),
    role: 'admin',
  },
  {
    id: 2,
    username: 'user',
    email: 'user@example.com',
    password: await bcrypt.hash('qwerty', 10),
    role: 'user',
  },
]

app.use((req, res, next) => {
  req.user = users[0]
  next()
})

app.post('/change-email', async (req, res) => {
  const { newEmail, password } = req.body

  if (!newEmail || !password) {
    return res.status(400).send('Введите пароль и новый email.')
  }

  const user = users.find((u) => u.id === req.user.id)

  if (!user) return res.status(404).send('Пользователь не найден.')

  const validPass = await bcrypt.compare(password, user.password)
  if (!validPass) {
    return res.status(400).send('Неверный пароль.')
  }

  const emailExists = users.some((u) => u.email === newEmail)
  if (emailExists) {
    return res.status(400).send('Этот email уже используется.')
  }

  user.email = newEmail

  res.send({ message: 'Email успешно обновлён.', user })
})

app.listen(3000, () => {
  console.log('Server started on port 3000')
})
