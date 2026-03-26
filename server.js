
import express from 'express'
import mongoose from 'mongoose';
import {shortUrl,getOriginalUrl} from './Controllers/url.js'
const app = express()

app.use(express.urlencoded({extended:true}))

mongoose.connect("mongodb+srv://root:4089@cluster1.leuoiaz.mongodb.net/",
    {
        dbName:"NodeJs_Tutorial"
    }).then(()=>console.log("MongoDb Connected...!")).
    catch((err)=>console.log(err));

app.get('/',(req,res)=>{
 
    res.render("index.ejs",{shortUrl:null})
})


// shorting url logic
app.post('/short',shortUrl)

// redirect to original  url using shortcode :- dynamic routing

app.get('/:shortCode',getOriginalUrl)

const port = 3000;
app.listen(port,()=>console.log(`Server is running on port ${port}`));