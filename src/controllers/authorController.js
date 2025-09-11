import { author } from '../models/Author.js'

class AuthorController {
  static async getAllAuthors (req, res) {
    try {
      const result = await author.find({})

      res
        .status(200)
        .json({
          message: 'Get authors with succsessfully',
          authors: result
        })

    } catch (e) {
        res
        .status(500)
        .json({
          message: `${e.message} - falied to get authors`,
        })
    }
  }

  static async GetSpecificAuthor (req, res) {
    try {
      const result = await author.findById(req.params.id)

      res
        .status(200)
        .json({
          message: 'Get author with succsessfully',
          author: result
        })

    } catch (e) {
        res
        .status(500)
        .json({
          message: `${e.message} - falied to get author`,
        })
    }
  }

  static async registerAuthor (req, res) {
    try {
      const newAuthor = await author.create(req.body)

      res
        .status(201)
        .json({
          message: "Author created successfully",
          author: newAuthor
        })
    } catch (e) {
      res
        .status(500)
        .json({
          message: `${e.message} - failed to create new author`
        })
    }
  }

  static async updateAuthor (req, res) {
    try {
      const result = await author.findByIdAndUpdate(req.params.id, req.body, {
        new: true
      })

      res
        .status(200)
        .json({
          message: 'Update author with succsessfully',
          updatedAuthor: result
        })

    } catch (e) {
        res
        .status(500)
        .json({
          message: `${e.message} - falied to update author`,
        })
    }
  }

  static async deleteAuthor (req, res) {
    try {
      await book.findByIdAndDelete(req.params.id)

      res
        .status(200)
        .json({
          message: 'author deleted with successfully' 
        })
    } catch (e) {
      res
        .status(500)
        .json({
          message: `${e.message} - falied to deleted author`
        })
    }
  }
}

export default AuthorController