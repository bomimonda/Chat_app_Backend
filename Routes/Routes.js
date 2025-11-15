import { Singin } from "../Controller/Controller.js";
import express from "express"
import { Alluser } from "../Controller/Controller.js";
import { Chatbackend } from "../Controller/Controller.js";
import { clickdata } from "../Controller/Controller.js";
import { imageset } from "../Controller/Controller.js";
import multer from "multer";
import path from "path";
import crypto from "crypto";
let route = express.Router();

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    console.log("file222");

    console.log(file);
    cb(null, "./Image");
  },
  filename: function (req, file, cb) {
    console.log(file);

    crypto.randomBytes(12, (err, bytes) => {
      let fn = bytes.toString("hex") + path.extname(file.originalname);
      console.log("fn");

      console.log(fn);

      cb(null, fn);
    });
    // const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
  },
});

const upload = multer({ storage: storage });
route.post("/Singin",Singin)
route.get("/user11",Alluser)
route.post("/Chating",Chatbackend)
route.post("/Clickable",clickdata)
route.post("/image",upload.single("file"),imageset)


export default route
