const express = require('express')
const colors = require('colors')
const dotenv = require('dotenv').config()
const connectDB = require('./config/db')
const errorHandler = require('./middleware/errorMiddleware')

const port = process.env.PORT || 5000

connectDB()

const app = express()

app.use(express.json())
app.use(express.urlencoded({extended: false}))

app.use('/api/tareas', require ('./routes/tareasRoutes'))
app.use('/api/users', require ('./routes/usersRoutes'))
app.get('/api/status', (req, res) => {
  res.json({ mensaje: 'API funcionando en AWS v2.0 actualizado' })
})
app.use(errorHandler)

app.listen(port, ()=> {
    console.log(`Servidor Iniciado en el puerto ${port}`)
})