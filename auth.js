function authenticate(username, password) {
    return username === "izabayo" && password === "izabayo";
}
module.exports = authenticate;
const authenticate = require("./auth");
console.log(authenticate("izabayo", "izabayo")); // true
console.log(authenticate("user", "0000"));   // false
