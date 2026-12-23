// ==========================================================================
// ASISTENTE IA DE MERCÈ (js/chat.js)
// Controla el envío de mensajes, los botones rápidos (chips) y las respuestas.
// ==========================================================================

const aiForm = document.getElementById('ai-form');
const aiInput = document.getElementById('ai-input');
const aiMessages = document.getElementById('ai-messages');
const chipButtons = document.querySelectorAll('.chip-btn');

// --------------------------------------------------------------------------
// 1. BASE DE CONOCIMIENTO LOCAL (Modo demo sin API Key)
// Sirve para probar el chat y para tener un "plan B" si falla la conexión.
// --------------------------------------------------------------------------
function obtenerRespuestaLocal(pregunta) {
  const texto = pregunta.toLowerCase();

  if (texto.includes('junior') || texto.includes('encaja') || texto.includes('equipo')) {
    return 'Mercè encaja muy bien en un equipo junior de desarrollo web porque combina formación actual en DAW (UOC) con una base profesional real en entornos exigentes (TV en directo, hospital). Es organizada, proactiva y aporta criterio visual para maquetación y UX/UI.';
  }

  if (texto.includes('resumen') || texto.includes('20 seg') || texto.includes('perfil')) {
    return 'Estudiante de DAW en la UOC enfocada en desarrollo web y bases de datos, con trayectoria previa como técnica audiovisual y editora de vídeo. Une código limpio con mirada cinematográfica.';
  }

  if (texto.includes('stack') || texto.includes('tecnolog') || texto.includes('herramienta') || texto.includes('aprendiendo')) {
    return 'En desarrollo web trabaja con HTML5, CSS3, JavaScript, PHP/Laravel, Java/JavaFX, MySQL/MariaDB, Python, Git/GitHub y Docker. En el área audiovisual domina Premiere Pro, After Effects, Photoshop, Illustrator y Figma.';
  }

  if (texto.includes('proyecto') || texto.includes('techbite') || texto.includes('chinook')) {
    return 'Entre sus proyectos destacan TechBite (landing page + identidad visual y spot en Premiere) y el proyecto Chinook de la UOC (triggers, funciones, cursores y optimización en MySQL). También mantiene su portfolio audiovisual en mercefilms.com.';
  }

  if (texto.includes('contacto') || texto.includes('email') || texto.includes('correo') || texto.includes('hablar')) {
    return 'Puedes copiar su email en el pie de página (botón "Copiar email") o contactar con ella a través de LinkedIn, GitHub o mercefilms.com.';
  }

  return 'Buena pregunta. Ahora mismo estoy funcionando en modo demo local. Puedes usar los botones rápidos de abajo para preguntarme por su encaje junior, su resumen en 20 segundos o su stack técnico.';
}

// --------------------------------------------------------------------------
// 2. FUNCIÓN PARA AÑADIR BURBUJAS DE MENSAJE AL CHAT
// --------------------------------------------------------------------------
function agregarMensaje(texto, tipo) {
  const msg = document.createElement('p');
  msg.className = `ai-msg ${tipo}`; // tipo será 'user' o 'bot'
  msg.textContent = texto;
  aiMessages.appendChild(msg);

  // Baja el scroll automáticamente hasta el último mensaje
  aiMessages.scrollTop = aiMessages.scrollHeight;
  return msg;
}

// --------------------------------------------------------------------------
// 3. ENVIAR PREGUNTA Y SIMULAR RESPUESTA
// (Más adelante conectaremos aquí el fetch('/api/chat') real con Gemini)
// --------------------------------------------------------------------------
async function procesarPregunta(pregunta) {
  const textoLimpio = pregunta.trim();
  if (!textoLimpio) return;

  agregarMensaje(textoLimpio, 'user');
  aiInput.value = '';

  const cargando = agregarMensaje('Pensando...', 'bot');

  try {
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ pregunta: textoLimpio })
    });

    if (!res.ok) throw new Error('Error en el servidor');

    const data = await res.json();
    cargando.textContent = data.respuesta;
  } catch (error) {
    // Si estás en local con Live Server (donde no existe /api/chat), usa la demo local
    cargando.textContent = obtenerRespuestaLocal(textoLimpio);
  }

  aiMessages.scrollTop = aiMessages.scrollHeight;
}

// --------------------------------------------------------------------------
// 4. EVENTOS DEL FORMULARIO Y DE LOS CHIPS
// --------------------------------------------------------------------------
if (aiForm) {
  aiForm.addEventListener('submit', (e) => {
    e.preventDefault(); // Evita que la página se recargue al enviar
    procesarPregunta(aiInput.value);
  });
}

chipButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const pregunta = btn.dataset.question;
    procesarPregunta(pregunta);
  });
});