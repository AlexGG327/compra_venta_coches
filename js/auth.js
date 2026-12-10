function registrarse(nombre, email, password, password2, latitud, longitud) {
    if (password !== password2 && password.length < 6) {
        alert("Contraseñas distintas o menores de 6 letras.");
        return;
    }

    const info_usuario_registrarse = {
        "username": String(nombre),
        "email": String(email),
        "password": String(password),
        "latitude": Number(latitud),
        "longitude": Number(longitud)
    };

    const JSON_info_usuario = JSON.stringify(info_usuario_registrarse);
    console.log(JSON_info_usuario);

    fetch("https://practicaprogramacionweb.duckdns.org/users/register" , {
        method: "POST",
        headers: {
            'Content-Type': "application/json; charset=UTF-8"
        },
        body: JSON_info_usuario
    })
        .then(response => {
            if (!response.ok) {
                alert("Registro no válido comprueba los datos");
                throw new Error("Registro no válido comprueba los datos.")
            }
            return response.json();
        })
        .then(data => {
            console.log("Registro completo, Respuesta del post: ", data);
            iniciar_sesion(email, password);
        })
        .catch(error => {
            console.error("Error al registarse: ", error);
        });
}

function iniciar_sesion(email, password) {
    const info_usuario_iniciar_sesion = {
        "email": String(email),
        "password": String(password),
    };

    const JSON_info_usuario = JSON.stringify(info_usuario_iniciar_sesion);
    console.log(JSON_info_usuario);

    fetch("https://practicaprogramacionweb.duckdns.org/auth/login" , {
        method: "POST",
        headers: {
            'Content-Type': "application/json; charset=UTF-8"
        },
        body: JSON_info_usuario
    })
        .then(response => {
            if (!response.ok) {
                alert("Email o contraseña no válidos.");
                throw new Error("Email o contraseña no válidos.")
            }
            return response.json();
        })
        .then(data => {
            console.log("Respuesta del post: ", data);

            localStorage.setItem("token", data.access_token);
            localStorage.setItem("email", email);

            console.log("Token guardado: ", localStorage.getItem("token"));
            alert("Inicio de sesión correcto.");
            window.location.href = "coches.html";
        })
        .catch(error => {
            console.error("Error al iniciar sesión: ", error);
        });
}