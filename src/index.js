const express = require('express');
//Inicializando la app express
const app = express();
app.get("/", function(req,res){
    return res.json({mensaje: "saludos desde mi app de node (modificado ultima modificacion )"})
});
app.listen(3000, function(){
    console.log("servidor Corriendo en el 3000 (ulmima modificacion)");
})
