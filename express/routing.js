/* express router and route handling.

    Router: 
            Express Router is a built-in Express feature that allow us
              - to create re-usable route handlers and 
              - organize application routes into separate files based on functionality.
    
              - We create a router instance using express.Router(), 
              - define routes on that instance using HTTP methods such as GET, POST, .. 
              - and then mount the router in the main Express application using app.use()
            
*/

// controller/userController.js
export const getUserById = async (req, res) => {
    
    // ------
    
};

// routes/useRoutes.js
import express from "express";

const router = express.Router();

router.get("/:id", getUserById);

export default router;


// main application. server.js
import express from "express";
import userRoutes from "./routes/userRoutes.js";

const app = express();

app.use(express.json());

app.use("/users", userRoutes);

app.listen(5000);


//-------------------------------------------------------------------

/* routing or route handling
  
   Route handling determines which function should execute 
   when client sends a request to a particular URL using a specific HTTP method.
   
    we have static route, dynamic route, query parameter route
*/

import express from "express";

const router = express.Router();

// 1. Static route means fixed url path ....http://localhost:5000/users/profile
router.get("/profile", (req, res) => {
    
  const { name, email, password } = req.body;

  res.status(201).json({
    message: "User registered successfully",
    name,
    email

  });
});

// 2. Dynamic route... http://localhost:5000/users/101
router.get("/:id", (req, res) => {
    
  const userId = req.params.id;

  res.json({
    message: "User details",
    userId
  });
});

// 3. Query parameter route...http://localhost:5000/users?page=2&limit=10&search=sandesh
router.get("/", (req, res) => {
    
  const { page, limit, search } = req.query;

  res.json({
    page,
    limit,
    search
  });
});

export default router;


//----------------------------------------------------

/* route chaining
    
    means defining multiple HTTP method handlers for the same URL path using the router.route() method.
*/

router.route("/users/:id")
  .get(getUser)
  .put(updateUser)
  .delete(deleteUser);
