import express from 'express'
import BookController from './../controllers/bookController.js'

const routes = express.Router()

routes.get('/books', BookController.listAllBooks)
routes.get('/books/search', BookController.searchForQuery)
routes.get('/books/:id', BookController.specificBook)
routes.post('/books', BookController.registerBooks)
routes.put('/books/:id', BookController.updateBook)
routes.delete('/books/:id', BookController.deleteBook)

export default routes