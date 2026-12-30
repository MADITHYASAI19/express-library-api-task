// Tasks 1, 3, 4, 5 and 6: write your code here
const ex=require('express');
const app=ex();
app.use(ex.json());

app.get("/",(req,res)=>{
    res.json({"message":"Welcome to the Avengers API"});
});


app.listen(3000);