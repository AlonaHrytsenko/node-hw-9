import express from 'express'
import bcrypt from 'bcrypt'

const app = express()
app.use(express.json())

const users = []
let idCounter = 1

app.post('/register', async (req, res) => {
  try {
    const { email, password, username } = req.body

    if (!email || !password || !username) {
      return res.status(400).send('Заполните все поля')
    }

    const existingUser = users.find((user) => user.email === email)
    if (existingUser) {
      return res.status(400).send('Email уже зарегистрирован')
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    const newUser = {
      id: idCounter++,
      username,
      email,
      password: hashedPassword,
    }

    users.push(newUser)

    res.status(201).json({
      message: 'Регистрация прошла успешно',
      user: {
        id: newUser.id,
        username: newUser.username,
        email: newUser.email,
      },
    })
  } catch (err) {
    res.status(500).json({ message: 'Ошибка сервера', error: err.message })
  }
})

app.listen(3000, () => {
  console.log('Server started on port 3000')
})
