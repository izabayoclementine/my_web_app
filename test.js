// test.js
const authenticate = require("./auth");

console.log(authenticate("admin", "12345"));   // Expected: Login successful!
console.log(authenticate("user", "0000"));     // Expected: Invalid username or password.
