const students = [
    {name : "Shreena", marks : 98},
    {name : "Dhruva", marks : 95},
    {name : "Pushti", marks : 93}
]

const passedStud = students.find((student) => student.marks > 95)
console.log(passedStud)

const users = [
  { name: "Alice", active: true },
  { name: "Bob", active: false },
  { name: "Charlie", active: true }
]

const activeUsers = users.filter(user => user.active)

console.log(activeUsers)

