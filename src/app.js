import express from 'express'
import connectInDatabase from './config/dbConnect.js'
import routes from './routes/index.js'

const connection = await connectInDatabase()

connection.on('error', (erro) => {
  console.error('Erro de conexão', erro)
})

connection.once('open', () => {
  console.log('Conexão feita com sucesso')
})

const app = express()
routes(app)


// app.get('/books', async (req, res) => {
//   const booksList = await book.find({})
//   res
//     .status(200)
//     .json(booksList)
// })

export default app
