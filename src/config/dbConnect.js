import mongoose from 'mongoose'

const connectInDatabase = async () => {
  mongoose.connect(process.env.DB_CONNECTION_STRING)

  return mongoose.connection
}

// password mongo: hjdd2kqlVgeLUDhG
// connection string: mongodb+srv://nohanpablo:hjdd2kqlVgeLUDhG@cluster0.mpbloee.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0

export default connectInDatabase
