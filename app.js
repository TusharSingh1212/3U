let express = require('express');
let app = express();
let mongoose = require('mongoose');
let bcrypt = require('bcrypt');
let path = require('path');
let bodyParser = require('body-parser');
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(bodyParser.urlencoded({ extended: true }));
let user = require('./model/user');

app.use(express.urlencoded({ extended: true }));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

mongoose.connect("mongodb://127.0.0.1:27017/3U")
    .then(() => {
        console.log("connected to database");
    })
    .catch((err) => {
        console.log(err);
    });

app.get('/register', (req, res) => {
    res.render('register');
});

app.post('/register', async (req, res) => {
    let { Uname, Upass } = req.body;

    try {
        let hash = await bcrypt.hash(Upass, 10);
        let u = new user({
            username: Uname,
            password: hash
        });
        await u.save();

        console.log("User registered");
        res.send("User registered");

    } catch (err) {
        console.log(err);
        res.send("Something went wrong");
    }
});

app.listen(3000, () => {
    console.log("app running at port 3000");
});