import express from 'express';
const citiesRouter = express.Router();

import {getLuagres, getLugar, getRutas, getRuta, postLugar, postRuta, deletelugar, deleteRuta}
    from '../controller/cities.js';

citiesRouter.get('/lugares', getLuagres);
citiesRouter.get('/lugares/:id', getLugar);
citiesRouter.get('/rutas', getRutas);
citiesRouter.get('/rutas/:id', getRuta);
citiesRouter.post('/lugares', postLugar);
citiesRouter.post('/rutas', postRuta);
citiesRouter.delete('/lugares/:id', deletelugar);
citiesRouter.delete('/rutas/:id', deleteRuta);

export {
    citiesRouter,
};