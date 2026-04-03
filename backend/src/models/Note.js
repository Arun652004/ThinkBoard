import mongoose from "mongoose"

//1- create a schema
//2- model based off that schema


//1-

const noteSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },

    content: {
    type: String,
    required: true,
   },
},

 {timestamps: true} //MongoDB automatically gives createdAt, updatedAt
);

//2- Model

const Note = mongoose.model("Note",noteSchema)

export default Note












