import {findAllLugares, findLugar, findAllRutas, findRuta, registerLugar, registerRuta, modifyLugar, modifyRuta,
    removeLugar, removeRuta} from '../serviece/cities.js';

const getCities = (async (req, res) => {
    const data = await findAllLugares ;

    return res.status(200).json(data);
});

const getRutas = (async (req, res) => {
    const data = await findAllRutas;

    return res.status(200).json(data);
});

const getLugar = (async (req, res) => {
    const data = await findLugar;

    return res.status(200).json(data);
});

const getRuta = (async (req, res) => {
    const data = await findRuta;

    return res.status(200).json(data);
});

const postLugar = (async (req, res) => {
    const result = await registerLugar(req.body.name, req.body.country, req.body.continente, req.body.description,
        req.body.populationValue, req.body.language, req.body.climate, req.body.MejorEpocaParaVisitarla);

    return res.status(201).json({
        id: result[0],
        name: req.body.name,
        country: req.body.country,
        continente: req.body.continente,
        description: req.body.description,
        populationValue: req.body.populationValue,
        language: req.body.language,
        climate: req.body.climate,
        MejorEpocaParaVisitarla: req.body.MejorEpocaParaVisitarla,
    });
});

const postRuta = (async (req, res) => {
    const result = await registerRuta(req.body.name, req.body.RutaHisotrica, req.body.RutaComercial,
        req.body.RutaGastronomica, req.body.RutaNatural, req.body.RutaCultural);

    return res.status(201).json({
        id: result[0],
        name: req.body.name,
        RutaHisotrica: req.body.RutaHisotrica,
        RutaComercial: req.body.RutaComercial,
        RutaNatural: req.body.RutaNatural,
        RutaCultural: req.body.RutaCultural,
    });
});

const putLugar = (async (req, res) => {
    const result = await modifyLugar(req.body.name, req.body.country, req.body.continente, req.body.description,
        req.body.populationValue, req.body.language, req.body.climate, req.body.MejorEpocaParaVisitarla);

    return res.status(204).json({
        id: result[0],
        name: req.body.name,
        country: req.body.country,
        continente: req.body.continente,
        description: req.body.description,
        populationValue: req.body.populationValue,
        language: req.body.language,
        climate: req.body.climate,
        MejorEpocaParaVisitarla: req.body.MejorEpocaParaVisitarla,
    });
});

const putRuta = (async (req, res) => {
    const result = await modifyRuta(req.body.name, req.body.RutaHisotrica, req.body.RutaComercial,
        req.body.RutaGastronomica, req.body.RutaNatural, req.body.RutaCultural);

    return res.status(204).json({
        id: result[0],
        name: req.body.name,
        RutaHisotrica: req.body.RutaHisotrica,
        RutaComercial: req.body.RutaComercial,
        RutaNatural: req.body.RutaNatural,
        RutaCultural: req.body.RutaCultural,
    });

});

