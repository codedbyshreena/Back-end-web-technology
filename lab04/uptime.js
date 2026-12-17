const os = require("os")

let sec = os.uptime()
let hours = (os.uptime() / 3600)

console.log("Time in Seconds : ", sec)
console.log("Time in Hours : ", hours)