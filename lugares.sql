CREATE TABLE lugares (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre TEXT,
    pais TEXT,
    continente TEXT,
    descripcion TEXT,
    poblacion INTEGER,
    idioma TEXT,
    moneda TEXT,
    clima TEXT,
    mejorEpocaParaVisitarla TEXT
);

CREATE TABLE rutas (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    lugar_id INTEGER,
    rutaHistorica TEXT,
    rutaCultural TEXT,
    rutaNatural TEXT,
    rutaGastronomica TEXT,
    rutaComercial TEXT,
    FOREIGN KEY (lugar_id) REFERENCES lugares(id)
);