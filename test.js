const authenticate = require("./auth");

console.log(authenticate("admin", "12345")); 
console.log(authenticate("user", "0000"));
