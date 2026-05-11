const eventEmitter = require('events');

const emitter = new eventEmitter();

//Only two keymethods in event 
//* 1. on(eventName, listner) <--- create event

emitter.on("GREET", (args) => {
    console.log(`Hello World ${args.username} with Id:${args.id}`)
})

//* 2. emit(eventName, [args])    <--Accepts multiple arguments <--execute event

emitter.emit("GREET", {
    username: "Mayank",
    id: 1
});

// exapmle
//Greete()
//Gives Hello world