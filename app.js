const express = require("express");

const app = express();

app.get("/", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
        <title>Node.js Kubernetes Demo</title>
        <style>
            body {
                font-family: Arial, sans-serif;
                text-align: center;
                margin-top: 100px;
                background-color: #f4f4f4;
            }
            .container {
                background: white;
                padding: 30px;
                border-radius: 10px;
                width: 500px;
                margin: auto;
                box-shadow: 0px 0px 10px rgba(0,0,0,0.1);
            }
            h1 {
                color: green;
            }
        </style>
    </head>
    <body>
        <div class="container">
            <h1>🚀 Node.js Application Running on Kubernetes</h1>
            <p>Application deployed successfully!</p>
            <p>Version: 1.0.0</p>
            <p>Status: Healthy</p>
        </div>
    </body>
    </html>
  `);
});

app.get("/health", (req, res) => {
  res.json({ status: "UP" });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
