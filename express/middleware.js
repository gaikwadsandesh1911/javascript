/*  middleware

     Middleware in Express.js is nothing but a function 
     that executes during the request-response cycle. 

     It has access to the request object (req), response object (res), and the next() function, 
     next function passes control to the next middleware or route handler.
    

*/

/*  1. application level middleware
    
    It is registered on main express application using app.use()
    whenever application receives requst, this middleware executes before matching route.
    
*/

const logger = (req, res, next) => {
  console.log(req.method, req.url);
  next();
};

app.use(logger);


// we can restrict it to perticular route path
app.use("/api", logger)
//Now it applies to requests under /api.

//----------------------------------------------------

/* 2. Router level middleware

   it is attached to an Express Router instance using router.use()

*/
// routes/userRoutes.js
import express from "express";

const router = express.Router();

const checkUser = (req, res, next) => {
  console.log("User router middleware");
  next();
};

// Router-level middleware
router.use(checkUser);


router.get("/", (req, res) => {
  res.send("All users");
});

export default router;


// server.js
app.use("/users", userRoutes);

//--------------------------------------------------


/* 3. Built-in middleware

     these middleware are provided by express itself.

*/

// 1. express.json() :  parse incoming json req body into js object, and make data available on req.body
app.use(express.json());


// 2. express.urlencoded() :  parse incoming URL- encoded form data.
app.use(express.urlencoded({ extended: true }));

// 3. express.static("public") :  Serves static files such as images, CSS, JavaScript and HTML
app.use(express.static("public"));
/*

public/
  images/
    logo.png
    
we can access image using     http://localhost:5000/images/logo.png

*/

//-------------------------------------------------------

/* 4. third party middleware:  
    
       developed by external packages, which provides additional finctionality
      to our express application.
*/

// 1. cors():   control cross-origin resource sharing
import cors from "cors";

app.use(cors());

// 2. cookie-parser:  parse cookies

// 3. helmet:   sets http security headers.

// 4. multer:    handle multipart/form data file upload


//---------------------------------------------------------


/* error handling middleware:

    used to catch and handle errors that occur during the request-response cycle.
    
    unlike normal middleware it has four parameters

*/
const errorHandler = (err, req, res, next) => {
    
  console.error(err);

  res.status(500).json({
    message: "Internal Server Error"
  });
};

app.use(errorHandler);


// we pass error to error handling middleware by providing argument to next(err) function
app.get("/users", (req, res, next) => {
  try {
    throw new Error("Something went wrong");
  } catch (error) {
    next(error);
  }
});