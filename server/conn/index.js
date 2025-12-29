var mysql = require('mysql');

console.log(process.env.NODE_ENV)
var con = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database:"holol"
});

con.connect(function(err) {
  if (err) throw err;
  console.log("ATC Connected!");
});
module.exports=con
