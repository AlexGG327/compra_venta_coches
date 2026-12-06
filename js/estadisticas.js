let todos_los_coches = []

async function recibir_coches() {
    try {
        const token = localStorage.getItem("token");

        const respuesta = await fetch("https://practicaprogramacionweb.duckdns.org/cars", {
            headers: { Authorization: "Bearer " + token }
        });

        if (!respuesta.ok) {
            alert("Error al obtener los coches");
            return;
        }

        const coches = await respuesta.json();
        todos_los_coches = coches;

        crear_grafico_coches(coches);
    }

    catch (error) {
        console.error("Error:", error);
    }
}

function crear_grafico_coches(coches) {
    let numero_de_comprados = 0;
    let numero_de_en_venta = 0;

    coches.forEach(function(coche) {
        if (coche.state == "Comprado") {
            numero_de_comprados += 1;
        }

        else {
            numero_de_en_venta += 1;
        }
    });

    const xValues = ["Todos", "En venta", "Comprados"];
    const yValues = [coches.length, numero_de_en_venta, numero_de_comprados];
    const barColors = ["red", "green", "blue"];

    const ctx = document.getElementById('grafico_coches');

    new Chart(ctx, {
    type: "bar",
    data: {
        labels: xValues,
        datasets: [{
        backgroundColor: barColors,
        data: yValues
        }]
    },
    options: {
        plugins: {
        legend: {display: false},
        title: {
            display: true,
            text: "Estadísticas de coches vendidos",
            font: {size: 16}
        }
        }
    }
    });
}

async function crear_mapa() {
    try {
        const token = localStorage.getItem("token");

        const respuesta = await fetch("https://practicaprogramacionweb.duckdns.org/users/locations", {
            headers: { Authorization: "Bearer " + token }
        });

        if (!respuesta.ok) {
            alert("Error al obtener los coches");
            return;
        }

        lista_marcadores = [];

        const ubicacion_usuarios = await respuesta.json();

        ubicacion_usuarios.forEach(function(datos_usuario) {
            console.log(datos_usuario)

            const ubicacion = ol.proj.fromLonLat([datos_usuario.longitude, datos_usuario.latitude]);

            const marcador = new ol.Feature({
                geometry: new ol.geom.Point(ubicacion),
                nombre: datos_usuario.username
            });

            marcador.setStyle(new ol.style.Style({
                image: new ol.style.Circle({
                    radius: 7,
                    fill: new ol.style.Fill({
                        color: "#007bff"
                    }),
                    stroke: new ol.style.Stroke({
                        color: "#ffffff",
                        width: 2
                    })
                }),

                text: new ol.style.Text({
                    text: datos_usuario.username,
                    font: "bold 14px Arial",
                    fill: new ol.style.Fill({
                        color: "#000000"
                    }),
                    stroke: new ol.style.Stroke({
                        color: "#ffffff",
                        width: 3
                    }),
                    offsetY: -18
                })

            }));

            lista_marcadores.push(marcador);
        });

        const capaVectorial = new ol.layer.Vector({
            source: new ol.source.Vector({
                features: lista_marcadores
            })
        });

        const mapa = new ol.Map({
            target: "mapa_de_usuarios",
            layers: [
                new ol.layer.Tile({
                    source: new ol.source.OSM()
                }),
                capaVectorial
            ],
            view: new ol.View({
                center: ol.proj.fromLonLat([-3.7037883, 40.4166161]),
                zoom: 6
            })
        });
    }

    catch (error) {
        console.error("Error:", error);
    }
}