/* mongoose

     Mongoose is an ODM (Object Data Modeling) library for MongoDB and Node.js. 
     It provides a structured way to interact with MongoDB using schemas and models.
    
     using mongoose.schema() method, we define structure of data.

     using mongoose.modal() method, we create modal from schema and also create collection automatically.
     modal provides an interface to perform db operations on corresponding collection,

*/

// db connection
import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected");
  } catch (error) {
    console.log(error.message);
    process.exit(1);
  }
};

export default connectDB;


// create schema and modal
import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    
  name: {
    type: String,
    required: true
  },

  email: {
    type: String,
    required: true,
    unique: true
  },

  age: {
    type: Number,
    default: 18
  }
}, {
  timestamps: true
});

// modal
const User = mongoose.model("User", userSchema);

export default User;
