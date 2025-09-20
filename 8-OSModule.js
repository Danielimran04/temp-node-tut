const { log } = require("console");
const os = require(`os`);// node js dh buitl in os version
const { release } = require("process");

// info about current user 
const user = os.userInfo();
console.log(user);


// method returns the system uptime in seconds
console.log(`The system Uptime is ${os.uptime()} seconds`);

const currentOS = {
    name: os.type(),
    release: os.release(),
    totalMem: os.totalmem(),
    freeMem: os.freemem(),
}
console.log(currentOS);