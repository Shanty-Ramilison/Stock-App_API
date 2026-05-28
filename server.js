const express= require('express')

const cors = require('cors') //pour autoriser les requetes React

require('dotenv').config()

const app= express()

app.use(express.json())
app.use(cors())

const authRoutes= require('./routes/auth.routes')
const produitsRoutes= require('./routes/produits.routes')

//on connecte les routes a l'app
app.use('/api/auth', authRoutes)
app.use('/api/produits', produitsRoutes)

app.get('/', (req, res)=>{
    res.json({message: '✅ API REST opérationnelle !'})
})

const PORT=process.env.PORT || 3000
app.listen(PORT, ()=>{
    console.log(`🚀 Serveur lancé sur http://localhost:${PORT}`)
})
