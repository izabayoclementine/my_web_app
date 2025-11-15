function authenticate(username, password) {
    // combined or chosen version
    return username === "admin" && password === "12345";
}

module.exports = authenticate;

