/* ==========================================================
   Café Molienda | js/main.js
   Activa el plugin de jQuery bxSlider en el slider del inicio.

   Este archivo se carga al final de index.html, DESPUÉS de jQuery y
   de bxSlider, porque el plugin necesita que jQuery ya exista.

   Referencias:
   OpenJS Foundation. (2023). jQuery (versión 3.7.1) [Biblioteca de JavaScript]. https://jquery.com/
   Wanderski, S. (2017). bxSlider (versión 4.2.17) [Plugin de jQuery]. https://bxslider.com/
   ========================================================== */

// $(document).ready espera a que el HTML termine de cargar antes de
// ejecutar el código; si no, el slider todavía no existiría en la página.
$(document).ready(function () {

  // Solo en pantallas táctiles activamos el deslizar con el dedo: en la
  // computadora esa opción de bxSlider bloquea los clics en las flechas.
  var esTactil = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

  // Buscamos la lista .slider-cafe y la convertimos en carrusel con bxSlider
  $('.slider-cafe').bxSlider({
    auto: true,             // las imágenes avanzan solas
    pause: 4500,            // cada imagen se queda 4,5 segundos
    autoHover: true,        // si el mouse está encima, el slider se detiene
    speed: 600,             // la transición dura 0,6 segundos
    captions: true,         // muestra el title de cada imagen como pie de foto
    pager: true,            // puntos debajo para saltar a una imagen
    controls: true,         // flechas de anterior y siguiente
    adaptiveHeight: true,   // el alto se ajusta a cada imagen
    touchEnabled: esTactil  // deslizar con el dedo solo en celulares y tablets
  });

});
