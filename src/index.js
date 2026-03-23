// importar express , el framework para manejar las rutas y peticiones

import express from 'express';

//importamos nuetro router de usuario
import userRouter from './routes/user.js';

//importar las varibales de entorno desde el archivo .env

import dotenv from 'dotenv';
dotenv.config();

//creamos una instacia de express(nuestro servidor)
const app = express();

// middlware que permite intrepetar JSON en las peticiones
app.use(express.json());

//definimos una ruta get en la raiz del servidor

app.get('/',(req,res) =>{
    res.send('Hola, mundo UNICAES! El servidor esta funcionando correctamente')
});

//asociamos todas las rutas de usuario al prefijo "/users"
app.use('/user',userRouter);

//iniciamos el servidor en el puerto definido en la variable de entorno
//o de lo contrario usamos el puerto 3000

app.listen(process.env.PORT || 3000, () => {
    console.log(`Servidor corriendo en http:${process.env.PORT || 3000}`);
});