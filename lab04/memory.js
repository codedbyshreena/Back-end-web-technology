const os = require("os")

let totalMem = os.totalmem()
let freeMem = os.freemem()

console.log("Total Memory : ", totalMem)
console.log("Free Memory : ", freeMem)

let totalMemGB = (os.totalmem / (1024 * 1024 * 1024)).toFixed(2)
let freeMemGB = (os.freemem / (1024 * 1024 * 1024)).toFixed(2)

console.log("Total Memory : " + totalMemGB + "GB")
console.log("Free Memory : " + freeMemGB + "GB")