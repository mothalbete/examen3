// Botón de saludo
document.getElementById("saludoBtn").addEventListener("click", () => {
    alert("¡Hola! Gracias por visitar la página");
});

// Formulario
document.getElementById("formulario").addEventListener("submit", function(e) {
    e.preventDefault();

    const nombre = document.getElementById("nombre").value;
    const correo = document.getElementById("correo").value;

    const resultado = document.getElementById("resultado");
    resultado.innerHTML = `
        <strong>Datos recibidos:</strong><br>
        Nombre: ${nombre}<br>
        Correo: ${correo}
    `;
});
