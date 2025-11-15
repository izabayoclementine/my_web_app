const authenticate = require("./auth");

console.log(authenticate("admin", "12345")); // Login successful
console.log(authenticate("user", "0000"));   // Invalid username or password
