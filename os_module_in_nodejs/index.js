// os-demo.js
// Node.js OS module – all important methods in one place

const os = require("os");

// 1️⃣ Basic OS info
console.log("OS Platform:", os.platform());      // win32, linux, darwin
console.log("OS Type:", os.type());              // Windows_NT, Linux
console.log("OS Release:", os.release());
console.log("OS Architecture:", os.arch());     // x64, arm

// 2️⃣ CPU information
const cpus = os.cpus();
console.log("CPU Cores:", cpus.length);
console.log("CPU Model:", cpus[0].model);

// 3️⃣ Memory information
console.log("Total Memory (GB):", (os.totalmem() / 1024 / 1024 / 1024).toFixed(2));
console.log("Free Memory (GB):", (os.freemem() / 1024 / 1024 / 1024).toFixed(2));

// 4️⃣ System uptime
console.log("System Uptime (hours):", (os.uptime() / 3600).toFixed(2));

// 5️⃣ User information
console.log("User Info:", os.userInfo());

// 6️⃣ Home & temp directory
console.log("Home Directory:", os.homedir());
console.log("Temp Directory:", os.tmpdir());

// 7️⃣ Network interfaces
const networks = os.networkInterfaces();
for (const name in networks) {
  for (const net of networks[name]) {
    if (net.family === "IPv4" && !net.internal) {
      console.log("Network:", name, "IP:", net.address);
    }
  }
}

/*
INTERVIEW SUMMARY:
- os module provides operating system related utilities
- Used for system metrics, monitoring, performance tuning
- Helpful in scaling, clustering, logging, analytics
*/
