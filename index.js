require('dotenv').config();

const express = require('express');
const cors = require('cors');
const { getConection } = require('./db/db-conect-mongose');

if (!process.env.JWT_SECRET) {
    console.error('Falta la variable de entorno JWT_SECRET. Revise el archivo .env (vea .env.example).');
    process.exit(1);
}


const app =express();
const port = process.env.PORT || 4000;

//implementamos cors
app.use(cors());

getConection();



//parser JSON

app.use(express.json());

app.use('/login',require('./router/auth'));
app.use('/usuario',require('./router/user'));
app.use('/genero',require('./router/genero'));
app.use('/director',require('./router/director'));
app.use('/tipo',require('./router/tipo'));
app.use('/productora',require('./router/productora'));
app.use('/media',require('./router/media'));


app.listen(port,()=>{
    console.log(`API escuchando en el puerto ${port}`)
})
