/* What is express.js

    Express.js is a minimal and flexible web application framework built on top of node.js
    
    It simplify backend development with node js by providing features like,
    routing, middleware, http request-response handling and error handling.

    It is mainly used to build REST API and web applications.

*/


/* minimal and flexible

    Minimal means Express gives you only the basic building blocks like:
    (routing + middleware + + error handling + req-res handling).

    Flexible means it doesn't force you to follow fixed or strict architecture.
    We can structure our project in any ways.
        - MVC (Model-View-Controller)
        - Microservice
        - etc.
*/


// ----------------------------------------------------------


/* API

    API stands for application programming interface, 
    they are the set of rules, which communication between different software system and exchange data.

    we have, 
        - web api's
        - database api's
        - os api's

*/

/* REST API's

    REST stands for 'Representational State Transfer' is the architecture style.
    used to design api's using HTTP methods.

*/


// ---------------------------------------------------


/* how we create express or node app.

    create folder and open in commandLine terminal.
    give command   npm init --y     which create package.json file.

    now install express and other dependecies.
    
*/


// ----------------------------------------------------


/* express architecture and req res cycle.

   - express server receives request sent from client,
   - The request passes through different middleware functions, 
      such as JSON parsing, authentication and validation.
   - matches the request with the appropriate route and 
      handles the business logic, interacts with the database if required
   - sends http response back to client

*/


// -----------------------------------------------------


/* process

    process is global object provided by Node.js
    that represent currently running node.js process.

    exprss does not create process object. Node.js create
    when we run
        - node server.js. 

    we use it:

        - for accessing environment variables
            - process.env.PORT

        - listen for os signals
            - SIGTERM, SIGINT

        - handle process level errors.
            - uncaughtException, unhandledRejection

*/

