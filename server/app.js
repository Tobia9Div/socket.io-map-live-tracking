const Express = require("express")();
var cors = require('cors');
var con = require('./conn/index')
const Http = require("http").Server(Express);
const Socketio = require("socket.io")(Http, {
  cors: {
    origin: '*',
  }
});

const Markers = [];

Socketio.on("connection", socket => {

  console.log("the " + socket.id + "is connected")
  for (let i = 0; i > Markers.length; i++) {
    socket.emit("marker", Markers[i])
  }


  socket.on("order-cords", data => {

    console.log("The order coordinates are ", data)
    //update on orders table =>{lat,lan}
    con.query(`update orders set lat='${data.lat}' ,lng='${data.lng}' where id="1"`, (err, result) => {
      if (result) {
        console.log("location updated successfully")
      }
      else {
        console.log("location updated successfully", err)
      }
    })
  })
  //flow the driver
  socket.on("marker", data => {
    console.log(data)
    con.query(`update users set lat='${data.lat}' ,lng='${data.lng}' where id="1"`, (err, result) => {
      if (result) {
        console.log("location updated successfully")
      }
      else {
        console.log("location updated successfully", err)
      }
    })
    Markers.push(data);

    Socketio.emit("marker", data)

  });
});

Http.listen(3000, () => {
  console.log('Listen At 3000');
});