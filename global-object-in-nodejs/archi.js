const fs = require('fs');

setImmediate(() => {
    console.log("Hello from setImmediate");
})

console.log("Hello World -1");

//Output:
//Hello World -1

//Hello from setImmediate


//Main Thread
//1. Init Project
//2. Top-level Code Execution
//3. Require Modeule
//4. Event Callback Register

//goes to event loop IN Event loop below->
//5. Check for Timers //setTimeout and setInterval
//6. Check for I/O Operations
//7. Check for setImmediate
//8. Check for Process Next Tick Queue

// process.env.UV_THREADPOOL_SIZE = require('os').cpus().length; // Set this first!

// const crypto = require("crypto"); // Import after setting UV_THREADPOOL_SIZE
// let start = Date.now();

// crypto.pbkdf2("password-1", "salt1", 100000, 1024, "sha512", () => {
//   console.log(`${Date.now() - start}ms Done`);
// });

// crypto.pbkdf2("password-1", "salt1", 100000, 1024, "sha512", () => {
//   console.log(`${Date.now() - start}ms Done`);
// });

// crypto.pbkdf2("password-1", "salt1", 100000, 1024, "sha512", () => {
//   console.log(`${Date.now() - start}ms Done`);
// });

// crypto.pbkdf2("password-1", "salt1", 100000, 1024, "sha512", () => {
//   console.log(`${Date.now() - start}ms Done`);
// });

// crypto.pbkdf2("password-1", "salt1", 100000, 1024, "sha512", () => {
//   console.log(`${Date.now() - start}ms Done`);
// });


console.log('UV_THREADPOOL_SIZE:', process.env.UV_THREADPOOL_SIZE);