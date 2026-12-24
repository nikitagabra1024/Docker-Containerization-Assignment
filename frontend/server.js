
const express = require("express");
const path = require("path");

const app = express();

const PORT = 3000;

// Middleware to read form data
app.use(express.urlencoded({ extended: true }));

// Display the HTML form
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "index.html"));
});

// Handle form submission
app.post("/submit", async (req, res) => {
    const { name, email, message } = req.body;

    try {
        const response = await fetch("http://backend:5000/submit", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name: name,
                email: email,
                message: message
            })
        });

        const result = await response.json();

        res.send(`
            <h2>${result.message}</h2>
            <p>Name: ${name}</p>
            <p>Email: ${email}</p>
            <p>Message: ${message}</p>
            <a href="/">Go Back</a>
        `);

    } catch (error) {
        res.status(500).send("Unable to connect to Flask backend.");
    }
});

// Start the frontend server
app.listen(PORT, () => {
    console.log(`Frontend running at http://localhost:${PORT}`);
});
