const http = require("http");
const fs = require("fs");

const PORT = 8080;

const server = http.createServer((request, response) => {
  const log = `${Date.now()}: New Request Recieved From ${request.url}.\n`;

  fs.appendFile("log.txt", log, (error) => {
    if (error) {
      console.error("Error in writing log: ", error);
      response.statusCode = 500;
      response.end("Internal Server Error");
      return;
    } else {
      response.end("Hello from my server");
    }
  });
});

server.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});
