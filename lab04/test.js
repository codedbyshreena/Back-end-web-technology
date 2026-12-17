const path = require("path")

let inputPath1 = "C://users/arjun"
let inputPath2 = "/users/arjun"
let inputPath3 = "users/arjun"

let a = path.isAbsolute(inputPath1)
let b = path.isAbsolute(inputPath2)
let c = path.isAbsolute(inputPath3)

console.log("Input 01 : ", a)
console.log("Input 02 : ", b)
console.log("Input 03 : ", c)
