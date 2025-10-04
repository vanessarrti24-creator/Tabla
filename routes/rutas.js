import {Router} from "express" //de expres unicamente necesitamos a router //ejs es un motor de vistas
const router = Router()

var artistas = ["Bethoven", "Van Gog", "Mozart", "Picasso"]

router.get("/", function(req, res){//res es para mandar a pantalla
	res.render("home", {artistas})
})

router.get("/info/:c", function(req,res){
	var c = req.params.c
	console.log(c)
	res.render("informacion", {c})
})

router.get("/contactanos", function(req,res){
	res.render("contactanos")
})

router.post("/contactanos", function(req,res){
	var nombre = req.body.nombre
	var edad = req.body.edad
	console.log("Nombre: "+nombre+" Edad: "+edad)
	res.render("respuesta",{nombre, edad})
})
export default router 
//usamos start cuando estamos con el servidor
//usamos dev cuando aun estamos programando