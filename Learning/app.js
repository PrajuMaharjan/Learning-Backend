const express=require("express");
const path = require("path");

// Require the seperate routes
const usersRouter = require("../routes/users");
const productsRouter = require("../routes/products");

const app = express();
const port = 8080;

// Middleware to parse JSON request bodies
app.use(express.json());

// Middleware to parse URL-encoded request bodies
app.use(express.urlencoded({extended:true}));

// Middleware to serve static files from the public directory
app.use(express.static("public"));

// Using absolute path(recommended)
app.use("/images",express.static(path.join(__dirname,"public","images")));

// Set the view engine to EJS
app.set("view engine","ejs");

// Set the directory where the templates are located
app.set("views","./views");

// Send static image over the route
app.get("/see-static",(req,res)=>{
    res.send(`<img src="/images/foto.jpg" alt="Foto">`);
});

// Middleware to clean and capitalize a name
function cleanName(req,res,next){
    if(typeof req.body?.name === "string"){
        const trimmedName=req.body.name.trim();
        const words=trimmedName.split(/\s+/);
        const capitalizedName=words.map(word=>{
            return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
        });
        
    req.body.name=capitalizedName.join(" ");
    }
    next();
}

// POST route that uses JSON middleware(cleanName)
app.post("/api/users",cleanName,(req,res)=>{
    // req.body contains the parsed JSON data
    console.log(req.body);
    res.status(201).json({message:"User created",user:req.body});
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

// Route that may throw an error
app.get("/error",(req,res)=>{
    // Demo error
    throw new Error("Something went wrong!"); 
});

// Route that uses next(error) for asynchronous code
app.get("/async-error",(req,res,next)=>{
    // Simulating an asynchronous operation that fails
    setTimeout(()=>{
        try{
            // Something that might fail
            const result = nonExistentFunction();
            res.send(result);
        }catch(error){
            next(error);
        }
    },100);
});

// Use the custom route files
app.use("/users",usersRouter);
app.use("/products",productsRouter);

// Root route(http://localhost:8080)
app.get("/",(req,res)=>{
    res.send("Main application home page");
})

// Route that renders a template
app.get("/index",(req,res)=>{
    const data = {
            title:"Express Template Example",
            message:"Hello from EJS!",
            items:["Item 1","Item 2","Item 3"]
    };

    // Render the views/index.ejs template
    res.render("index",data);
});

// Catch all other routes
app.all('/*path',(req,res)=>{
    res.status(404).send("404 - Page not found.");
});

// Error handling middleware. Must have four parameters
app.use((err,req,res,next)=>{
    console.error(err.stack);
    res.status(500).send("Something is broken!");
});

// Start the server
app.listen(port,()=>{
    console.log(`Server running at http://localhost:${port}`);
});