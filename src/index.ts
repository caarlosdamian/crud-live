import express, { json } from 'express';
import router from './routes/index.ts';


const app = express();
app.use(json());
app.use(router);

app.listen(process.env.PORT || 3032, async() => {
  console.log('process.env.PORT',process.env.PORT)
  console.log('Aplicacion corriendo en puerto 3032');
});
