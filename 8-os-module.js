const os = require("os");

// info about current user
console.log(os.userInfo());

// method returns the system uptime in seconds

console.log(`The System uptime IS ${os.uptime()} seconds`);

const currentOs = {
  name: os.type(),
  release: os.release(),
  totalMem: os.totalmem(),
  freeMem: os.freemem(),
};

console.log(currentOs);
