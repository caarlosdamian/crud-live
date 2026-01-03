import express from 'express';
import router from './routes/index.ts';

const app = express();

app.use(router);

app.listen(process.env.PORT || 3032, () =>
  console.log('Aplicacion corriendo en puerto 3032')
);
