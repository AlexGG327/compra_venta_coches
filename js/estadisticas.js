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

        crear_tabla_coches(coches);
        iniciar_datatable();
    }

    catch (error) {
        console.error("Error:", error);
    }
}

function crear_tabla_coches(coches) {

    const lista = document.getElementById("tabla_todos_los_coches");
    lista.innerHTML = "";

    const filtro = document.getElementById("tipo_coche");
    const valor_filtro = filtro.value;

    coches.forEach(function(coche) {
        if (filtro == coche.category) {}

        else {
            const fila = lista.insertRow();

            const posiciones =[coche.name, coche.price + " €", coche.km + " km", coche.description, coche.category, coche.state]

            posiciones.forEach(function(valor) {
                fila.insertCell().textContent = valor;
            });

            const celdaImagen = fila.insertCell();

            if (coche.image) {
                const img = document.createElement("img");
                img.src = coche.image;
                img.alt = "Imagen de " + coche.name;
                img.className = "imagen-coche";
                celdaImagen.appendChild(img);
            }

            if (coche.state == "En venta") {
                const celdaBoton = fila.insertCell();
                const boton = document.createElement("button");
                boton.className = "boton-carrito";
                boton.textContent = "Añadir al carrito";
                boton.type = "button";
                boton.className = "boton-carrito";

                boton.onclick = function() {
                    carrito(coche);
                };

                celdaBoton.appendChild(boton);
            }

            else {
                const celdaBoton = fila.insertCell();
                const div = document.createElement("div");
                div.className = "boton-carrito";
                div.textContent = "No se puede comprar";

                celdaBoton.appendChild(div);
            }
        }
        
    });
}