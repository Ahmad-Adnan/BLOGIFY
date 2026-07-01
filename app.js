import express from "express";


const app = express();

const port = 3000;


// EJS setup
app.set("view engine","ejs");


// Middleware
app.use(express.urlencoded({extended:true}));


// CSS folder
app.use(express.static("public"));


// Store posts
let posts = [];


// Home Route
app.get("/",(req,res)=>{

    res.render("index",{
        posts:posts
    });

});



// Create page
app.get("/create",(req,res)=>{

    res.render("create");

});



// Create Post
app.post("/create",(req,res)=>{

   const newPost = {

id: Date.now(),

title:req.body.title,

content:req.body.content,

author:req.body.author,

category:req.body.category,

date:new Date().toLocaleDateString()

};





    posts.push(newPost);


    res.redirect("/");


});



// Edit page

app.get("/edit/:id",(req,res)=>{


    const post = posts.find(
        p => p.id == req.params.id
    );


    res.render("edit",{
        post:post
    });


});



// Update Post

app.post("/edit/:id",(req,res)=>{


    const post = posts.find(
        p => p.id == req.params.id
    );


    post.title=req.body.title;

    post.content=req.body.content;


    res.redirect("/");


});



// Delete Post

app.post("/delete/:id",(req,res)=>{


    posts = posts.filter(

        p => p.id != req.params.id

    );


    res.redirect("/");


});





app.listen(port,()=>{

    console.log(`Server running at http://localhost:${port}`);

});