import express from "express";
import fs from "fs";
import path from "path";
import userData from "./data/data.js";

const app = express();
app.use(express.json());

const dataFilePath = path.join("data", "data.js");

const PORT = 8080;

//1. GET Request
app.get("/", (req, res) => {
  res.status(200).send("Hello World");
});

//Industry Standards
//  app.get("/api/v1/users", (req, res)=>{
//     res.status(200).send(userData);
//  })

//Query Parameters
app.get("/api/v1/users", (req, res) => {
  //Query Parameters
  //http://localhost:8080/api/v1/users?name=John <-- gives data of john from userData
  const { name } = req.query;
  if (name) {
    const user = userData.filter((user) => {
      return user.name === name;
    });
    return res.status(200).send(user);
  }
  res.status(200).send(userData);
});

//Router Params
app.get("/api/v1/users/:id", (req, res) => {
  const { id } = req.params;
  const parseId = parseInt(id);

  const user = userData.find((user) => {
    return user.id === parseId;
  });
  if (user) {
    res.status(200).send({ message: "User found", data: user });
  } else {
    res.status(404).send({ message: "User Not Found" });
  }

  // res.status(200).send("User Found");
});

//2. POST Request(For sending data to server)
app.post("/api/v1/users", (req, res) => {
  // console.log(req.body);
  const { name, displayname } = req.body;

  const newUser = {
    id: userData.length + 1,
    name,
    displayname,
  };
  //IN MEMORY server restrat data khtm
  userData.push(newUser);
  console.log("User Data: ", userData);

  // 2️⃣ File ke andar write
  const fileContent = `const data = ${JSON.stringify(
    userData,
    null,
    2
  )}; export default data;`;

  fs.writeFileSync(dataFilePath, fileContent, "utf-8");

  res
    .status(201)
    .send({ message: "Data has been added successfully", data: newUser });
});

//3 PUT Request (it is for updating data on server update whole entity likeupdate whole one user)
app.put("/api/v1/users/:id", (req, res) => {
  const {
    body,
    params: { id },
  } = req;
//   console.log(" Request Body:  -> ", req.body);
//   console.log(" request Params:  -> ", req.params);

const parseID = parseInt(id);
  const userIndex = userData.findIndex((user) => user.id === parseID);

  if(userIndex === -1){
    res.status(404).send("User Not Found");
  }

  userData[userIndex] = {
    id:parseID,
    //Bache krte hai noobs
    //id:parseID,
    //name: body.name,
    //displayname: body.displayname,
    ...body
  }

    // 2️⃣ File ke andar write
  const fileContent = `const data = ${JSON.stringify(
    userData,
    null,
    2
  )}; export default data;`;

  fs.writeFileSync(dataFilePath, fileContent, "utf-8");


  res.status(200).send({messgae:"User Updated", data:userData[userIndex]});
});

//4 PATCH Request (it is for updating data on server only one entity in one field for ex update just user name)

app.patch("/api/v1/users/:id", (req, res) => {
  const {
    body,
    params: { id },
  } = req;
//   console.log(" Request Body:  -> ", req.body);
//   console.log(" request Params:  -> ", req.params);

const parseID = parseInt(id);
  const userIndex = userData.findIndex((user) => user.id === parseID);

  if(userIndex === -1){
    res.status(404).send("User Not Found");
  }

  userData[userIndex] = {
    ...userData[userIndex], ...body
  }

    // 2️⃣ File ke andar write
  const fileContent = `const data = ${JSON.stringify(
    userData,
    null,
    2
  )}; export default data;`;

  fs.writeFileSync(dataFilePath, fileContent, "utf-8");


  res.status(200).send({messgae:"User Updated", data:userData[userIndex]});
});

// 5. DELETE Request (delete user from server)
app.delete("/api/v1/users/:id", (req, res) => {
  const { id } = req.params;
  const parseID = parseInt(id);

  const userIndex = userData.findIndex((user) => user.id === parseID);

  if (userIndex === -1) {
    return res.status(404).send({ message: "User Not Found" });
  }

  // Remove user
  const deletedUser = userData.splice(userIndex, 1);

  // Write updated data to file
  const fileContent = `const data = ${JSON.stringify(
    userData,
    null,
    2
  )}; export default data;`;

  fs.writeFileSync(dataFilePath, fileContent, "utf-8");

  res.status(200).send({
    message: "User Deleted Successfully",
    data: deletedUser[0],
  });
});




app.listen(PORT, (req, res) => {
  console.log(`Server running at PORT: ${PORT}`);
});
