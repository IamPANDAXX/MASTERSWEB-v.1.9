//Funcion del top reloj//
function actualizarReloj() {
    const clock = document.getElementById('clock');
    const fecha = new Date();

    let horas = fecha.getHours();
    let minutos = fecha.getMinutes();
    let segundos = fecha.getSeconds();
    let ampm = horas >= 12 ? 'PM' : 'AM';

    //Convertir las horas al formato de 12 horas
    horas = horas % 12;
    horas = horas ? horas : 12;

    minutos = minutos < 10 ? '0' + minutos : minutos;
    segundos = segundos < 10 ? '0' + segundos : segundos;

    clock.textContent = `${horas}:${minutos}:${segundos} ${ampm}`;
  }

  setInterval(actualizarReloj, 1000);

