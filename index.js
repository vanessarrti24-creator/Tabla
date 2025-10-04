//var a = 10
//ar b = 20
//console.log("La suma es: ", a+b)
import express from "express"
import rutas from "./routes/rutas.js"

const app = express()

app.use(express.urlencoded({extended:true})) 
app.set("view engine", "ejs")//view engine es el motor de vistas 
app.use("/",rutas) 


const PORT = process.env.PORT || 3000 //de esta forma recupero lo que me mandan a travez del sistema operativo
app.listen(PORT, function(){
	console.log("Aplicación en http://localhost:"+PORT)
})
//localhost:3000