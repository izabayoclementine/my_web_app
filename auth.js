function authenticate(username, password) {
    const validUser = "admin";
    const validPassword = "12345";

    if (username === validUser && password === validPassword) {
        return "Login successful!";
    } else {
        return "Invalid username or password.";
    }
}

module.exports = authenticate;
