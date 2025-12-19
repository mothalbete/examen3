document.getElementById("cargarBtn").addEventListener("click", function() {

    const xhr = new XMLHttpRequest();
    xhr.open("GET", "https://restcountries.com/v3.1/all?fields=name");

    xhr.onload = function() {
        if (xhr.status === 200) {
            const datos = JSON.parse(xhr.responseText);

            let lista = "<ul>";

            datos.forEach(pais => {
                lista += `<li>${pais.name.common}</li>`;
            });

            lista += "</ul>";

            document.getElementById("resultado").innerHTML = lista;
        } else {
            document.getElementById("resultado").innerHTML = "Error al cargar los datos";
        }
    };

    xhr.onerror = function() {
        document.getElementById("resultado").innerHTML = "No se pudo conectar con la API";
    };

    xhr.send();
});
