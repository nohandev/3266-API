import mongoose from 'mongoose'

const connectInDatabase = async () => {
  mongoose.connect(process.env.DB_CONNECTION_STRING)

  return mongoose.connection
}

export default connectInDatabase
