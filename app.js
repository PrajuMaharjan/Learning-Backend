const express=require("express");
const app = express();
const port = 8080;

// Respond to GET request on the root route
app.get("/",(req,res)=>{
    res.send("GET request to the homepage!");
});

// Respond to the POST request on the root route 
app.post("/",(req,res)=>{
    res.send("POST request to the homepage");
});

// Respond to GET request on the /about route
app.get("/about",(req,res)=>{
    res.send("About page");
});

// Route with parameters
app.get("/users/:userId/books/:bookId",(req,res)=>{
    res.send(`User ID: ${req.params.userId}, Book ID: ${req.params.bookId}`);
});

// Route handling query parameters
app.get("/search",(req,res)=>{
    // Access query parameters using req.query
    const {name,category}=req.query;
    res.send(`Name: ${name}, Category: ${category || 'none'}`);
});

// Catch all other routes
app.all('/*path',(req,res)=>{
    res.status(404).send("404 - Page not found.");
});

// Start the server
app.listen(port,()=>{
    console.log(`Server running at http://localhost:${port}`);
});