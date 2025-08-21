const express = require('express');
const path = require("path");
const bcrypt = require("bcrypt");
const collection = require("./config");

const app = express();

// Middleware
app.set('view engine', 'ejs');
app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Routes
app.get("/", (req, res) => {
    res.render("login");
});

app.get("/signup", (req, res) => {
    res.render("signup");
});

// Handle Signup
app.post("/signup", async (req, res) => {
    const { username, password } = req.body;

    try {
        // check if user already exists
        const existingUser = await collection.findOne({ name: username });
        if (existingUser) {
            return res.send("User already exists! Please login.");
        }

        // hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // save new user
        const newUser = new collection({
            name: username,
            password: hashedPassword
        });

        await newUser.save();
        res.redirect("/"); // go to login page after signup
    } catch (error) {
        console.error(error);
        res.send("Error while signing up");
    }
});

// Handle Login
app.post("/login", async (req, res) => {
    const { username, password } = req.body;

    try {
        const user = await collection.findOne({ name: username });
        if (!user) {
            return res.send("User not found! Please signup first.");
        }

        // compare password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.send("Invalid password!");
        }

        res.render("home", { username: user.name }); // login success
    } catch (error) {
        console.error(error);
        res.send("Error while logging in");
    }
});

// Server
const port = 5000;
app.listen(port, () => {
    console.log(`Server running on Port: ${port}`);
});
