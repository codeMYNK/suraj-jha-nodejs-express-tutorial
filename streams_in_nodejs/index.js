const http = require('http');
const fs = require("fs");
const { Transform ,pipeline} = require("stream");

const server = http.createServer((request, response) => {

    // !1. Downloading  file bad way
    // const file = fs.readFileSync('sample.txt')
    // return response.end(file);

    // !2. Downloading file in good way
    // const readableStream = fs.createReadStream("sample.txt");
    // readableStream.pipe(response);
    // response.end(); <--ye bs white screen dikha dega isse remove krdo

//Stream of two types majorly readable and writeable
// accept Readble things <-- Pipe --> accept Writeable Things
//Request jo hota hai wo readable stream hota hai
//response jo hota hai wo writeable stream hota hai

  // ------ 2nd way read and write

  // !1 WRONG APPROCH COPY FILE FROM ONE FILE TO ANOTHER IN OUTPUT TXT FROM SAMPLE TXT
  // const file = fs.readFileSync("sample.txt");
  // fs.writeFileSync("output.txt", file);
  // response.end();

  //!2 RIGHT APPROCH - GOOD WAY COPY FILE FROM ONE FILE TO ANOTHER IN OUTPUT TXT FROM SAMPLE TXT

  // const readStream = fs.createReadStream("sample.txt");
  // const writeStream = fs.createWriteStream("Output-Stream.txt");

  // readStream.on("data" , (chunk)=>{
  //   console.log("Chunk : ", chunk);
  //   writeStream.write(chunk);
  // })

  // ?---3---------String processing----------

  //Task 1 : convert to uppdercase
  //Task 1 : convert ipsum to Mayank

  const readStream = fs.createReadStream("sample-string.txt");
  const writeStream = fs.createWriteStream("Output-Stream.txt");

  // //BAD APPROCH
  // readStream.on("data", (chunk) => {
  //   const modifedWord = chunk.toString().toUpperCase().replace(/ipsum/gi, "Mayank")
  //   writeStream.write(modifedWord);
  // })

  // const samplefilestream = fs.createReadStream("sample-string.txt");
  // const outputwritablestream = fs.createWriteStream("Output-Stream.txt");

  const transformStream = new Transform({
    transform(chunk, encoding, callback) {
        const modifiedWord = chunk.toString().toUpperCase().replaceAll(/ipsum/gi , "Mayank")
        callback(null , modifiedWord)
    },
  });

  //  samplefilestream.pipe(transformStream).pipe(outputwritablestream);
  pipeline(
    // readStream, transformStream, pipeline, 
    readStream,
    transformStream,
    writeStream,
    (error) => {
      if (error) {
        console.error("Pipeline failed:", error);
        response.statusCode = 500;
        response.end("Error processing file");
      } else {
        response.end("File processed successfully");
      }
    })




});




const PORT = 8080;
server.listen(PORT, () => {
  console.log("Server is started at: ", PORT);
});