/*  What is node.js

    Node.js is javascript's runtime environment, built on google chrome's v8 engine,
    
    It provides built-in modules like: http, fs, events etc 
    which help us to create server side applications.
    
    Using node js we can create web server, rest api, real-time application, 
    online audio/video streaming applications.

*/


/* Advantages of node.js

     - Same language for frontend and backend.
     - NPM ecosystem Provides thousands of packages.
     - support non-blocking I/O operations.

*/


/* Is node.js single threaded

   Node.js, executes JavaScript code on a single main thread

   However, one of the core component of node js architecture is libuv, 
   which provides event loop and thread pool to handle asynchronous operations.

   This help node js handle multiple concurrent operations efficiently
   without blocking main thread.
  

*/



/*  Concurrency vs Parallelisim.

    Concurrency: Multiple operations can be in progress, but not execute on same time.
                 because node js is single threaded, it only uses one cpu core.

    Parallelism: Multiple operations actually execute on same time, using multiple cpu core.
    
                 Node js can also achieve parallelism using:
                   - 1. Worker Threads: Execute JavaScript in multiple threads.
                   - 2. Cluster: Run multiple Node.js processes.
                   - 3. Child Processes: Run separate processes

*/



/* Node.js arch.

    There are three main componets of Node.js runtime:

        1.  JS Engine

        2.  Node.js core modules
                - http module
                - file system module
                - os module
                - etc
                
        3. LIBUV
                - event loop,
                - thread pool

        
            Event loop has four phases:
                1.  Timer pahse (setTimeout, setInterval)
                2.  Polling phase (file/network)
                3.  Check pahse(setImmediate)
                4.  Close phase (for closing connection)

            Thread pool:
                collectioin of threads. where async operation are happens
                and their callback wait for their execution on
                one of the four phases of event loop.

                by defualt we have 4 threads in thread pool


        Apart from four phases of event loop, there are two more queue
            - process.nextTick()
            - Promise queue that is (Microtask queue)

            process.nextTick() has higher priority.

*/

console.log("Start");

setTimeout(() => {
    console.log("setTimeout");
}, 0);

setImmediate(() => {
    console.log("setImmediate");
});

fs.readFile(__filename, () => {

    console.log("File read");

    process.nextTick(() => {
        console.log("nextTick inside I/O");
    });

    Promise.resolve().then(() => {
        console.log("Promise inside I/O");
    });
});

process.nextTick(() => {
    console.log("nextTick");
});

Promise.resolve().then(() => {
    console.log("Promise");
});

console.log("End");


/*  Start
    End
    nextTick
    Promise
    setTimeout / setImmediate
    File read
    nextTick inside I/O
    Promise inside I/O

            
    Order between setTimeout and setImmediate can not be  guranteed on top level it depends on os
        
    inside poll phase setImmediate() runs before setTimeout().

    if we have to perform something immediately after I/O ( polling ) opration setImmediate() is used 
        
*/

// ----------------------------------------------------
      
/* what is REPL in node.js

    REPL stands for Read-Eval-Print-Loop.

    It is an interactive command-line environment provided by Node.js 
    where we can execute JavaScript code one statement at a time and 
    immediately see the result.

    It is useful for quickly testing and experimenting
    with JavaScript or Node.js features.

*/

// ------------------------------------------------------------------------
  

