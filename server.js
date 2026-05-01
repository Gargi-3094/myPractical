const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

const sendResponse = (res, msg, status = 200) => {
    res.status(status).json({
        message: msg,
        time: new Date().toLocaleTimeString()
    });
};


let users = [
    { id: 1, name: "Admin", email: "admin@gmail.com" },
    { id: 2, name: "John Doe", email: "john@email.com" }
];


app.get('/', (req, res) => {
    res.send("Server Running");
});

app.get('/users', (req, res) => {
    res.json(users);
});


app.get('/users/:id', (req, res) => {
    const user = users.find(u => u.id === parseInt(req.params.id));
    if (!user) return sendResponse(res, "User not found", 404);
    res.json(user);
});


app.post('/users', (req, res) => {
    const newUser = {
        id: users.length + 1,
        name: req.body.name,
        email: req.body.email
    };
    users.push(newUser);
    sendResponse(res, "User added successfully");
});

app.delete('/users/:id', (req, res) => {
    const id = parseInt(req.params.id);
    users = users.filter(u => u.id !== id);
    sendResponse(res, `User ${id} deleted`);
});


app.post('/login', (req, res) => {
    const { email, password } = req.body;

    
    if (!email || !password) {
        return sendResponse(res, "All fields required", 400);
    }

    
    if (email === "admin@gmail.com" && password === "1234") {
        sendResponse(res, "Login Success");
    } else {
        sendResponse(res, "Invalid Credentials", 401);
    }
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
