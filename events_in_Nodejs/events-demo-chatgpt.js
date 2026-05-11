// events-demo.js
// Node.js Events (EventEmitter) – single clean file example

const EventEmitter = require("events");

// 1. Create emitter instance
class Logger extends EventEmitter {}
const logger = new Logger();

// 2. Register listeners
logger.on("log", (message) => {
  console.log("LOG:", message);
});

logger.on("error", (err) => {
  console.error("ERROR:", err.message);
});

// 3. Emit events
logger.emit("log", "Server started");
logger.emit("log", "User logged in");
logger.emit("error", new Error("Database connection failed"));

// 4. One-time listener
logger.once("init", () => {
  console.log("Init event fired only once");
});

logger.emit("init");
logger.emit("init"); // will NOT run again

// 5. Listener count
console.log("log listeners:", logger.listenerCount("log"));

/*
INTERVIEW NOTES:
- EventEmitter = core async communication pattern in Node.js
- .on()   → register listener
- .emit() → fire event
- .once() → runs only one time
- Used internally by fs, streams, http, process
*/
