const express = require('express');

const SERVER_PORT = process.env.PORT || 3000;


const app = express();


app.use('/static', express.static("public"));
app.use(express.json()); 
app.use(express.urlencoded({ extended: true })); 


//http://localhost:3000/hello
app.get("/hello", (req, res) => {
    res.send("<h1>Hello Express JS</h1>")
})






//Query Parameters
//http://localhost:3000/user/Jacques/Antoine
//req.query
app.get("/user", (req, res) => {
    if(req.query == {} || !req.query.firstname || !req.query.lastname) {
        return res.status(400).json({ error: "Missing query parameters" });
    }
    console.log(req.query);
    
    const firstname = req.query.firstname;
    const lastname = req.query.lastname;

    res.json({
        student_firstname: firstname,
        student_lastname: lastname
    })
})

//Path Parameters
//http://localhost:3000/user/Jacques/Antoine
//req.params
app.post("/user/:firstname/:lastname", (req, res) => {
    console.log(req.params);
    if(!req.params.firstname || !req.params.lastname) {
        return res.status(400).json({ error: "Missing path parameters" });
    }
    
    const firstname = req.params.firstname;
    const lastname = req.params.lastname;
    res.json({
        student_firstname: firstname,
        student_lastname: lastname
    })
})

//Body Parameters as JSON
//req.body
// {
//     "firstname": "Jacques",
//     "lastname": "Antoine",
//}
//http://localhost:3000/user/Jacques/Antoine
//POST
//Content-Type: application/json
//Body
/*
    {
        "firstname": "Jacques",
        "lastname": "Antoine"
    }
*/
app.post("/user", (req, res) => {
    const user = req.body;
    console.log(user);

    const { firstname, lastname } = user;

    if(!user.firstname || !user.lastname) {
        return res.status(400).json({ error: "Missing body parameters" });
    }

    res.json({
        student_firstname: firstname,
        student_lastname: lastname
    })
})

app.listen(SERVER_PORT, () => {
    // console.loog("Server stareted");
    console.log(`Server is running on http://localhost:${SERVER_PORT}`);
});

