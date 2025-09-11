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

export default app
