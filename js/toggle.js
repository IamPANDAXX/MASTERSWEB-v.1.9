////funcion del toggle dark mode
var toggle = document.getElementById('contenedor-toggle');
var body = document.querySelector('body');

toggle.onclick=function(){
  toggle.classList.toggle('active');
  body.classList.toggle('active');
}