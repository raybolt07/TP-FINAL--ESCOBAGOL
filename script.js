// Esperamos a que todo el HTML esté cargado en el navegador
document.addEventListener("DOMContentLoaded", function() {
    
    // Guardamos en variables el formulario y el cartel de éxito usando sus ID
    const formulario = document.getElementById("form-contacto");
    const mensajeExito = document.getElementById("mensaje-exito");

    // Escuchamos cuando el usuario le da clic al botón de enviar
    formulario.addEventListener("submit", function(event) {
        
        // Evitamos que la página se recargue por defecto (vital en JS)
        event.preventDefault();

        // Si todo está bien, mostramos el cartel visual de confirmación
        mensajeExito.style.display = "block";

        // Limpiamos los campos del formulario para que quede vacío de nuevo
        formulario.reset();

        // Opcional: hacemos un scroll suave hacia el mensaje para que el usuario lo vea de una
        mensajeExito.scrollIntoView({ behavior: 'smooth' });
    });
});