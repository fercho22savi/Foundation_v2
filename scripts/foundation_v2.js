// Contadores animados
function animarContador(id, valorFinal, duracion) {
    let elemento = document.getElementById(id);
    let inicio = 0;
    let intervalo = setInterval(() => {
        inicio++;
        elemento.textContent = inicio;
        if (inicio >= valorFinal) clearInterval(intervalo);
    }, duracion);
}

window.onload = () => {
    animarContador("count1", 1200, 2);
    animarContador("count2", 85, 50);
    animarContador("count3", 30, 100);

    // Chart.js
    const ctx = document.getElementById("myChart").getContext("2d");
    new Chart(ctx, {
        type: "doughnut",
        data: {
            labels: ["Pacientes", "Médicos", "Proyectos"],
            datasets: [
                {
                    data: [1200, 85, 30],
                    backgroundColor: ["#27ae60", "#2980b9", "#e74c3c"],
                },
            ],
        },
    });
};

// Testimonios
let indice = 0;
function cambiarTestimonio(direccion) {
    let testimonios = document.querySelectorAll(".testimonial");
    testimonios[indice].classList.remove("active");
    indice = (indice + direccion + testimonios.length) % testimonios.length;
    testimonios[indice].classList.add("active");
}

// Modal
function abrirModal(tipo) {
    document.getElementById("modal").style.display = "flex";
    let contenido = "";
    if (tipo === "consulta")
        contenido =
            "<h3>Consultas</h3><p>Brindamos atención médica gratuita y especializada.</p>";
    if (tipo === "donacion")
        contenido =
            "<h3>Donaciones</h3><p>Tu ayuda es vital para llegar a más personas.</p>";
    if (tipo === "voluntariado")
        contenido =
            "<h3>Voluntariado</h3><p>Únete como voluntario y marca la diferencia.</p>";
    document.getElementById("modal-body").innerHTML = contenido;
}
function cerrarModal() {
    document.getElementById("modal").style.display = "none";
}

// Validación formulario
document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault();
    let nombre = document.getElementById("nombre").value;
    let correo = document.getElementById("correo").value;
    let mensaje = document.getElementById("mensaje").value;

    if (nombre && correo.includes("@") && mensaje) {
        alert("¡Gracias por contactarnos!");
        this.reset();
    } else {
        alert("Por favor completa todos los campos correctamente.");
    }
});
