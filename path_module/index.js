const path = require('path');

console.log("FILENAME📂" , __filename)
console.log("DIRNAME📂" , __dirname)

//Example: School Management System
//* folders/students/data.txt


//1. Join()
const filepath = path.join("folder", "students", "data.txt");

console.log(filepath);

const parsedDataPath = path.parse(filepath);
const resovedPath = path.resolve(filepath);
const extname = path.extname(filepath);
const basename = path.basename(filepath);
const dirname = path.dirname(filepath);

console.log({
    parsedDataPath,
    resovedPath,
    extname,
    basename,
    dirname
})

//JSON.parse()
//JSON.stringify()