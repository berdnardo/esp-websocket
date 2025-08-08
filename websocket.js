
let socket = new WebSocket('ws://192.168.1.21:81/', ['arduino']);

socket.onmessage = function (event) {
  document.getElementById('texto').innerHTML = event.data
  console.log(event.data);
}

