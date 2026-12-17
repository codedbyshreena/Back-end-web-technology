const path = require("path")

console.log("Directory : ", path.dirname(__dirname))
console.log("File Name: ", path.basename(__filename))
console.log("File Extension : ", path.extname(__filename))
console.log("Full Path : ", path.resolve(__filename))