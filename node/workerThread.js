/* worker-threads module

   worker thread allow us to execute javascript code on separate thread,
   without blocking main thread.

   Its mainly used to move or run cpu-intensive task parallelly on another thread, 
   while main thread continue handling incoming request and response.
    

  How does it works,
      
      - as main thread receives http request, it creates worker thread using Worker class and 
        sends received input data to worker thread.
        
      - worker thread perform cpu-intensive calculation and 
        send result back to main thread using parentPort.postMessage() method
        
      - main thread receives the result using Workers "message" event.
      - if error in worker thread, it automatically emmits "error" event.
      - when worker terminated after completing its task, it automatically emmits "exit" event.
        (here communication mainly happen through message passing)
        
      - express sends response to client

*/

// creating worker and waiting for its result is asynchronous.


/*. 

    imagine our ecom app has 1 lakh orders in database and 
    now admin has to generate sales report on click 

    The application needs to:
      - fetch order data from db
      - cal total revenue, group sales by product, etc.
    
    suppose we already fetch data from db query, 
    proceesing those record requires significant cpu time.

project/
│
├── server.js
└── report-worker.js

*/

// report-workers.js, handle cpu heavy task.

import { parentPort, workerData } from "node:worker_threads";

const orders = workerData.orders;

function generateReport(orders) {
    
  let totalRevenue = 0;
  let totalOrders = orders.length;

  const productSales = {};

  for (const order of orders) {
    totalRevenue += order.amount;

    if (!productSales[order.product]) {
      productSales[order.product] = 0;
    }

    productSales[order.product] += order.quantity;
  }

  return {
    totalRevenue,
    totalOrders,
    productSales
  };
}

const report = generateReport(orders);

parentPort.postMessage(report);


// server.js

import express from "express";
import { Worker } from "node:worker_threads";

const app = express();

function createReport(orders) {
    
  return new Promise((resolve, reject) => {

   // create worker thred
    const worker = new Worker(
      new URL("./report-worker.js", import.meta.url),
      {
        workerData: { orders }
      }
    );

    worker.on("message", resolve);

    worker.on("error", reject);

    worker.on("exit", (code) => {
      if (code !== 0) {
        reject(new Error("Report worker failed"));
      }
    });
  });
}

app.get("/admin/report", async (req, res) => {
  try {

    // Assume orders have been fetched from MongoDB
    const orders = [
      { product: "Laptop", amount: 50000, quantity: 1 },
      { product: "Mobile", amount: 20000, quantity: 2 },
      { product: "Laptop", amount: 50000, quantity: 1 },
      { product: "Tablet", amount: 15000, quantity: 1 }
    ];

    // Send CPU-intensive calculation to worker
    const report = await createReport(orders);

    res.json(report);

  } catch (error) {
    res.status(500).json({
      message: "Report generation failed"
    });
  }
});

app.get("/cart", (req, res) => {
  res.json({
    message: "Cart fetched successfully"
  });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});


//----------------------------------------------------------------------
/* 
    
    libuv's thread pool has four default thread, used for:
    
     1. file operation
     2. dns lookup() .. when our node app make api req to another url fetch(), it has to resolve ip addreass
     3. crypto operations, like password hashing, encryption, decryption
     4. zlib module, which used for compression,

*/

//---------------------------------------------------------------------