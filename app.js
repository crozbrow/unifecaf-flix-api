const express = require('express')
const cors = require('cors')

const filmeRoutes = require('./src/routes/filmeRoutes')

const app = express()

app.use(cors())
app.use(express.json())

app.use('/v1/controle-filmes', filmeRoutes)

const PORT = 8080

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`)
})