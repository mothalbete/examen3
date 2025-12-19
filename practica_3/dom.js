const btn = document.getElementById("toggleBtn");
const lista = document.querySelector(".actor_list");

btn.addEventListener("click", () => {
    const visible = lista.style.display === "block";

    if (visible) {
        lista.style.display = "none";
        btn.textContent = "Mostrar actores";
    } else {
        lista.style.display = "block";
        btn.textContent = "Ocultar actores";
    }
});
