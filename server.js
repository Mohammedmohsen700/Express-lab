const express = require('express')
const app = express()
 
app.use(express.static('public'))

app.get('/',function(req,res){
res.sendFile(__dirname +'/views1/home-page.html')
})

app.get('/about',function(req,res){
    res.sendFile(__dirname + '/views1/about.html')
})

app.get('/test',function(req,res){
res.send ("<P>SUCCESS!</P>")
})













app.listen(4000,function(){
console.log("App Is Working")
});