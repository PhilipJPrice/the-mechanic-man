const express = require('express');

const app = express();
const port = 3000;

//Middleware to parse incoming JSON requests
app.use(express.json());

// Serve static CSS files from the public folder
app.use(express.static('public'));

// Set EJS as the template engine
app.set('view engine', 'ejs');

// Basic GET route
app.get('/', (req, res) => {
	res.render('index', { title: '' });
});

// Start the server
app.listen(port, () => {
	console.log(`Server is running at http://localhost:${port}`);
});
