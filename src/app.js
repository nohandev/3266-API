import express from 'express'
import connectInDatabase from './config/dbConnect.js'
import book from './models/Books.js'

const connection = await connectInDatabase()

connection.on('error', (erro) => {
  console.error('Erro de conexão', erro)
})

connection.once('open', () => {
  console.log('Conexão feita com sucesso')
})

const app = express()
app.use(express.json())


// app.get('/books', async (req, res) => {
//   const booksList = await book.find({})
//   res
//     .status(200)
//     .json(booksList)
// })

export default app
