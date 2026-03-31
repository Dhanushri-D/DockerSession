const express = require("express");
const app = express();   

app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

let tasks = [];

// Home route
app.get("/", (req, res) => {
    res.sendFile(__dirname + "/views/index.html");
});

// Add task
app.post("/add", (req, res) => {
    const task = req.body.task;
    if (task) tasks.push(task);

    let taskList = tasks.map(t => `<li>✔ ${t}</li>`).join("");

    res.send(`
    <html>
    <head>
        <title>Tasks</title>
        <link rel="stylesheet" href="/style.css">
    </head>
    <body>

    <header>"📝Code to Container (CI/CD & Docker) Workshop Task Manager"</header>

    <div class="main">
        <div class="container">
            <h2>Your Tasks</h2>
            <ul>${taskList}</ul>
            <a href="/">⬅ Back</a>
        </div>
    </div>

    <footer>"The cloud is not just a technology, it’s a catalyst for innovation and transformation."</footer>

    </body>
    </html>
    `);
});

// Start server
app.listen(3000, () => {
    console.log("🚀 Server running on http://localhost:3000");
});