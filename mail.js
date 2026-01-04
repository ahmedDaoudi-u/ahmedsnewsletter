require('dotenv').config();
const express  = require("express");
const BodyParser = require("body-parser");
const request = require("request");
const https = require("https");
app = express();


app.use(BodyParser.urlencoded({extended:true}));
app.use(express.static("public"));

app.get("/",function(request,response){
  response.sendFile(__dirname + "/signup.html");
});




app.post("/",function(req,res){
  const f_name = req.body.f_name;
  const l_name = req.body.l_name;
  const email = req.body.email;

  const data = {
    members : [
      {
        email_address: email,
        status: "subscribed",
        merge_fields : {
          FNAME:f_name,
          LNAME:l_name
        }
      }
    ]
  };

  const jason_data = JSON.stringify(data);
  const mailchimpAPI = "https://us18.api.mailchimp.com/3.0/lists/efcd63a221";
  const options = {
    method:"POST",
    auth: `${process.env.MAILCHIMP_API_USER}:${process.env.MAILCHIMP_API_KEY}`
  }

  const request = https.request(mailchimpAPI,options,function(response){
    if (response.statusCode === 200){
        res.sendFile(__dirname + "/success.html");
    }
    else{
       res.sendFile(__dirname + "/failure.html");
    }
    response.on("data",function(data){
      console.log(JSON.parse(data));

    });
  });

  request.write(jason_data);
  request.end();


});


app.post("/failure",function(req,res){
  res.redirect("/");
})



app.listen(process.env.PORT || 3000,function(){
  console.log("The App Is Working On The 3000 Port");
})
