const os = require("os")

let cpu = os.cpus()

console.log("Number of CPU Cores : ", cpu.length)

for(let i = 0 ; i < cpu.length ; i++) {
    console.log("Model " + (i+1) + " Name : " + cpu[i].model)
}

console.log("Network Interface : ", os.networkInterfaces())
