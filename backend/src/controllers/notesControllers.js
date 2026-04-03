// export const getAllnotes = (req,res)=>{
//     res.status(200).send("you just fetched the notes");
// }

import Note from "../models/Note.js"

export async function getAllnotes(req,res){
     try{
      const notes = await Note.find().sort({createdAt:-1}) //.sort()({createdAt: -1}) showest the newest list first
      res.status(200).json(notes)
     }catch(error){
      console.error("Error in getAllNotes controller",error);
      res.status(500).json({message: "Internal server error"})

     }
 }

 export async function getNoteById(req,res){
   try{
      const note = await Note.findById(req.params.id)
      if(!note) return res.status(404).json({message:"Note not found"});
      res.json(note);
   }catch(error){
      console.error("Error in getNoteById controller",error);
      res.status(500).json({message: "Internal server error"})

   }
 }

export async function createNote(req,res){
  try{
   const {title, content} = req.body;
   const note = new Note({title:title, content:content}) //inside is key and value

   const savedNote =  await note.save()
   res.status(201).json(savedNote);
  }catch(error){
   console.error("Error in createNote controller",error);
      res.status(500).json({message: "Internal server error"})
  }
}

export async function updateNote(req,res){  //for post you need an id
   try{
     const {title,content} =  req.body
     const updateNote = await Note.findByIdAndUpdate(req.params.id,{title, content},{
      new : true,
     }); //this is done so that we can identify what is the id of the user

     if(!updateNote) return res.status(404).json({message: "Note not found"})

     res.status(200).json(updateNote)
   }catch(error){
       console.error("Error in updatedNote controller",error);
      res.status(500).json({message: "Internal server error"})
   }
}

export async function deleteNote(req,res){ //for this too id is required 

   try{
   const {title, content} = req.body
   const delNote = await Note.findByIdAndDelete(req.params.id, {title, content},{
   new: true
   });

   if(!delNote)return res.status(404).json({message: "Note not found"})
      
   res.status(200).json({message: "Note deleted successfully"})

   }catch(error){
      console.error("Error in deleteNote controller",error);
      res.status(500).json({message: "Internal server error"})
   }


}