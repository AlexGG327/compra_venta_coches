async function cargar_navbar() {

    try {
        const respuesta = await fetch("navbar.html");
        const navbar = await respuesta.text();
        document.querySelector("#navbar").innerHTML = navbar;

        if (localStorage.getItem("token")) {
            const contenedor_iniciado = document.getElementById("iniciado");

            const hijo = document.createElement("button");
            hijo.textContent = "Cerrar Sesión";
            hijo.classList.add("nav-link", "text-white");
            hijo.id = "cerrarSesion";
            hijo.onclick = cerrar_sesion;
            contenedor_iniciado.appendChild(hijo);
        }
        else{
            const contenedor_iniciado = document.getElementById("iniciado");

            const hijo_1 = document.createElement("button");
            hijo_1.textContent = "Iniciar Sesión";
            hijo_1.classList.add("nav-link", "text-white");
            hijo_1.id = "iniciar sesion";
            hijo_1.onclick = function() {
                window.location.href = "login.html";
            };
            contenedor_iniciado.appendChild(hijo_1);

            const hijo_2 = document.createElement("button");
            hijo_2.textContent = "Registrarse";
            hijo_2.classList.add("nav-link", "text-white");
            hijo_2.id = "registrarse";
            hijo_2.onclick = function() {
                window.location.href = "register.html";
            };
            contenedor_iniciado.appendChild(hijo_2);
        }
    }

    catch (error) {
        console.error("Error:", error);
    }
}
function cerrar_sesion(){
    localStorage.clear();
    window.location.href = "pagina_principal.html";
}

cargar_navbar();