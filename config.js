const mongoose = require("mongoose");

//MongoDB se connect
mongoose.connect("mongodb://localhost:27017/LoginForm").then(() => {
    console.log("MongoDB connected");
}) 

.catch((err) => {
    console.log("Failed to connect DB", err);
});

//Schema
const LoginSchema = new
mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true
    }
});

//Model / Collection
const collection = mongoose.model("users", LoginSchema);

module.exports = collection;