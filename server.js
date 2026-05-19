const express = require("express")

const app = express()
const puerto = 3000

app.use(express.text())

app.get("/", (req, res) => {
  res.send("¡Hola comunidad! Bienvenidos al espacio de comunicación y participación. Aqui construimos")
})

app.get("/campania", (req, res) => {
  res.send("Campaña: comunicación digital responsable,verifica siempre la información.")
})

app.get("/avisos", (req, res) => {
  res.send("Avisos comunitarios:Recuerda que todo lo que publicamos forma nuestra comunidad.")
})

app.post("/propuestas", (req, res) => {
  const propuesta = req.body

  console.log("Propuesta recibida:")
  console.log(propuesta)

  res.send("Tu propuesta ha sido recibida con exito .¡Gracias por participar y aportar ideas para mejorara: " + propuesta)
})

app.use((req, res) => {
  res.status(404).send("Ruta no encontrada. Revisa bien la dirección solicitada.")
})

app.listen(puerto, () => {
  console.log("Servidor Express funcionando en http://localhost:3000")
  console.log("Rutas disponibles:")
  console.log("GET  /")
  console.log("GET  /campania")
  console.log("GET  /avisos")
  console.log("POST /propuestas")
})
