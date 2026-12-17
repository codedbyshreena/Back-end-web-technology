const path = require("path")

// let p = "//folder//subfolder////file.txt"
let n = "C:\\\\\Backend-Web-Technology\\Lab04"
const normalPath = path.normalize(n)

console.log("Normal Path : " ,normalPath)