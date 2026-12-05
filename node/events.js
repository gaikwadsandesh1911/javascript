/* events module

   node js built-in events module allow us create, emit and listen to custom events
   through EventEmmiter class.

   on reference of EventEmmitter class we call:
    - on()  method to register an event listner and
    - emmit() method to trigger an event.


   we can implement event-driven programming using EventEmmiter class.
    
   it is useful if we want to:
     - send welcome message on user register.
     - logs user activity

*/
import { EventEmitter } from "node:events";

const eventEmitter = new EventEmitter();

// Register an listener
eventEmitter.on("userRegistered", (user) => {
  console.log(user);
});

// Emit event with data
eventEmitter.emit("userRegistered", { name: "sandesh", email: "sandesh@gmail.com" });

// argument passed to emit(), received by listners callback.

//-------------------------------------------------------

/* event driven architecture.
   
     it's a programming approach, where flow of program or execution of function
     is driven by event.

      Node.js event-driven architecture: Node.js can respond to events such as 
      incoming HTTP requests, file operations completing, timers, and network activity.
      
     Events module (EventEmitter): Provides a way to create, emit, and listen to 
     custom events in our applications.
*/

// orderEvents.js
import { EventEmitter } from "node:events";

const orderEvents = new EventEmitter();

export default orderEvents

//-----------------------

// orderListners.js
orderEvents.on("orderPlaced", async (order) => {
  console.log("Send confirmation email:", order.email);
});

orderEvents.on("orderPlaced", async (order) => {
  console.log("Update inventory:", order.productId);
});

orderEvents.on("orderPlaced", async (order) => {
  console.log("Save order activity log:", order._id);
});

//------------------------

//orderController.js
import orderEvents from "../events/orderEvents.js";
import Order from "../models/Order.js";

export const createOrder = async (req, res) => {
  try {
    const order = await Order.create({
      userId: req.user.id,
      productId: req.body.productId,
      quantity: req.body.quantity,
      email: req.user.email
    });

    // Emit event after successful database operation
    orderEvents.emit("orderPlaced", order);

    res.status(201).json({
      message: "Order placed successfully",
      order
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to place order"
    });
  }
};

//-------------------------------------------------



// once(). execute listner only once, even if we emmit event multiple time.
eventEmitter.once("login", () => {
  console.log("User logged in");  
});

eventEmitter.emit("login");
eventEmitter.emit("login");
eventEmitter.emit("login");
// output only one time



// off(). remove already registered listners
const greet = () => {
  console.log("Hello");
};

eventEmitter.on("greet", greet);

eventEmitter.off("greet", greet); // remove listner

eventEmitter.emit("greet");
// no output because listners removed already


