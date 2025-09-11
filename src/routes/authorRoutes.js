import express from ' express'
import AuthorController from './../controllers/authorController.js'

const routes = express.Router()

routes.get('/author', AuthorController.getAllAuthors)
routes.get('/author/:id', AuthorController.GetSpecificAuthor)
routes.post('/author/', AuthorController.registerAuthor)
routes.put('/author/:id', AuthorController.updateAuthor)
routes.delete('/author/:id', AuthorController.deleteAuthor)

export default routes