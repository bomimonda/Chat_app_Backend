import { Socket } from "socket.io";
import { io } from "../index.js";
import User from "../Model/User.js";
import express from "express"
import Message from "../Model/Message.js";
import { v2 as cloudinary } from "cloudinary";
import fs from "fs"
cloudinary.config({
  cloud_name: "dalzcsdsz",
  api_key: "321475811611578",
  api_secret: "KK-r3-HL3V3fzm_NDDKkY6vzxQI", // Click 'View API Keys' above to copy your API secret
});
export let Alluser=async(req,res)=>{
    let a=await User.find({},{password:0})
    console.log("summy");
    console.log(a);
    res.status(200).json({
        data:a,
        status:"Success fully"

    })
    
    
}



export let imageset=async(req,res)=>{
  console.log(req.body);

  try {
      let path1=req.file.path
      let date=new Date()
    console.log(req.body);

    let{userid,userName}=req.body
    console.log(userid);
    console.log(userName);
    
    
    
    console.log(req.file);
    let result=await cloudinary.uploader.upload(path1)
  //  console.log(result.secure_url);

   let a=await User.updateOne(
   { "_id":userid},
   {$set:{Image:result.secure_url,name:userName}}
   )
// console.log('cccaaaahhh');

//    console.log(a);


   if (a.modifiedCount==1) {
     fs.unlink(req.file.path, (error) => {
        if (error) {
          console.log(error);
        } else {
          console.log("Delete file");
        }
      });
   }


   let All=await User.find()
   console.log('All');
   
   console.log(All);
   io.emit("imageupload",All)

   res.status(200).json({
    data:All,
    message:"Success fully"
   })
   
   
  } catch (error) {
    
  }
  
}


export let Chatbackend=async(req,res)=>{
    let a=await Message.find()
    // console.log("a");
    // console.log("Chating");
    let{chatter,messager}=req.body
    
    console.log(req.body);

    const result = await Message.updateOne(
    {chater11:{ $all:chatter }},
    {
      $push: { messages:messager },

    },
   
  );

  // console.log(result);

  if (result.modifiedCount==0) {
    let a=await Message.insertOne({chater11:chatter,messages:messager})
    console.log(a);
    
  }

  else if(result.matchedCount==1&&result.modifiedCount==1){
    let message11=await Message.find({
  chater11: { $all: chatter }
})
    console.log("hip poi");
    
    console.log(message11);
    
res.status(200).json({
    data:message11,
    message:"Success fully data"
})
  }
  
    
    
}

export let clickdata=async(req,res)=>{
    console.log("walalallalal");
    
    console.log(req.body);

     let message11=await Message.find({
  chater11: { $all: req.body }
})
    console.log("hip poi jsjsjjsjsjsjjsjjsjsj");
    
    console.log(message11);
      res.status(200).json({
        data:message11,
        message:"success fully"
      })


}





export let Singin=async(req,res)=>{
    console.log(req.body);
    if (req.body.titel=="Sing Up") {
        let{name,email,password}=req.body
        let d=await User.insertOne({
            name:name,email:email,password:password,Image:""
        })
        console.log(d);

      

        if(d.length==0){
        res.status(400).json({
          
            status:" Not Success fully",
           
        })
        }else{
             res.status(200).json({
            data:d,
            status:"Success fully",
              id:d._id
              

        }) 

        
        }
        
        
    }else if (req.body.titel=="Log In") {
         let{email,password}=req.body
       let d=await User.find({email:email})
        console.log(d);

       

        if(d.length==0){
        res.status(400).json({
          
            status:" Not Success fully",
           
        })
        }else{
             res.status(200).json({
            data:d,
            status:"Success fully",
            id:d[0]._id
        })

     
        }
        
    }

            res.status(400).json({
          
            status:" Not Success fully",
           
        })
    
// let data=await User.insertOne(
    
// )
}


