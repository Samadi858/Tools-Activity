//port config
const port = 3001;
// express config
const exp = require('express');
//config the server application
const app = exp();

app.use(exp.json());
app.use(exp.urlencoded({ extended: true })); 
app.use(exp.static('public'));

//old way
//app.listen(port, function() {
//console.log("${port}");
//}

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});

//const name = "Samadi";
//const batch = "24.1";
//console.log(`Student Name: ${name}`);
//console.log(`Batch: ${batch}`);

app.get('/', (req, res) => {
    res.json({ Message: "HELLO" });
});

app.post('/greeting', (req, res) => {
    const userName = req.body.name; 
    res.redirect(`/greeting?name=${userName}`); 
});

app.get('/greeting', (req, res) => {
    const userName = req.query.name; 
    res.send(`
        <div style="text-align: center; margin-top: 20vh;">
            <h1 style="font-size: 3rem;">Hello, ${userName}!</h1>
            <br><br>
            <a href="/index.html" style="font-size: 1.2rem; text-decoration: none; padding: 10px 20px; background-color: #e0e0e0; color: black; border-radius: 5px; border: 1px solid #ccc;">Go Back</a>
        </div>
    `);
});

