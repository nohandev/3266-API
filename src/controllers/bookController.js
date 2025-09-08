import book from "./../models/Books.js"

class BookController {

  static async listAllBooks (req, res) {
    try {
      const listBooks = await book.find({})

      res
        .status(200)
        .json({
          message: 'Get books with succsessfully',
          books: listBooks
        })

    } catch (e) {
        res
        .status(500)
        .json({
          message: `${e.message} - falied to get books`,
        })
    }
  }

  static async specificBook (req, res) {
    try {
      const result = await book.findById(req.params.id)

      res
        .status(200)
        .json({
          message: 'Get book with succsessfully',
          books: result
        })

    } catch (e) {
        res
        .status(500)
        .json({
          message: `${e.message} - falied to get book`,
        })
    }
  }

  static async registerBooks (req, res) {
    try {
      const newBook = await book.create(req.body)

      res
        .status(201)
        .json({
          message: "Book created successfully",
          book: newBook
        })
    } catch (e) {
      res
        .status(500)
        .json({
          message: `${e.message} - failed to register a book`
        })
    }
  }

  static async updateBook (req, res) {
    try {
      const result = await book.findByIdAndUpdate(req.params.id, req.body, {
        new: true
      })

      res
        .status(200)
        .json({
          message: 'Update book with succsessfully',
          updatedBook: result
        })

    } catch (e) {
        res
        .status(500)
        .json({
          message: `${e.message} - falied to update books`,
        })
    }
  }

  static async deleteBook (req, res) {
    try {
      await book.findByIdAndDelete(req.params.id)

      res
        .status(200)
        .json({
          message: 'Book deleted with successfully' 
        })
    } catch (e) {
      res
        .status(500)
        .json({
          message: `${e.message} - falied to deleted book`
        })
    }
  }
}

export default BookController