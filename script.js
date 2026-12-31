
const chat = document.getElementById("chat");
const form = document.getElementById("chatForm");
const input = document.getElementById("userInput");

form.addEventListener("submit", function(event) {
  event.preventDefault();

  const message = input.value.trim();

  if (message === "") return;

  const userMessage = document.createElement("div");
  userMessage.className = "message";
  userMessage.style.marginTop = "12px";
  userMessage.style.color = "#ffffff";
  userMessage.textContent = "TÚ: " + message;

  chat.appendChild(userMessage);

  const response = document.createElement("div");
  response.className = "message";
  response.style.marginTop = "10px";

  const texto = message.toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

  let respuesta = "";

  if (/\bhola\b/.test(texto)) {
    respuesta = "Buenos días, señor. ¿En qué puedo ayudarle?";
  } else if (texto.includes("buenas noches")) {
    respuesta = "Buenas noches, señor. Todos los sistemas están operativos.";
  } else if (texto.includes("buenos dias")) {
    respuesta = "Buenos días, señor. Espero que tenga una excelente jornada.";
  } else if (texto.includes("quien sos")) {
    respuesta = "Soy JARVIS, su asistente personal.";
  } else if (texto.includes("que podes hacer")) {
    respuesta = "Puedo conversar, responder preguntas y ayudarle con sus tareas.";
  } else if (texto.includes("como te llamas")) {
    respuesta = "Mi nombre es JARVIS, señor.";
  } else if (texto.includes("como estas")) {
    respuesta = "Todos mis sistemas funcionan correctamente, señor.";
  } else if (texto.includes("jarvis")) {
    respuesta = "A sus órdenes, señor.";
  } else {
    respuesta = "Interesante mensaje, señor. Todavía estoy aprendiendo.";
  }

  response.textContent = "JARVIS: " + respuesta;
  chat.appendChild(response);

  input.value = "";
});
