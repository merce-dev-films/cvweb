export default async function handler(req, res) {
  // Solo permitimos peticiones POST desde nuestra web
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Método no permitido' });
  }

  const { pregunta } = req.body;
  if (!pregunta) {
    return res.status(400).json({ error: 'Falta la pregunta' });
  }

  // Leemos la clave secreta desde las variables de entorno del servidor (seguro)
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'API Key no configurada en el servidor' });
  }

  // Instrucciones y datos reales de tu CV para que la IA no invente nada
  const systemPrompt = `
    Eres el asistente de selección del CV web de Mercè Pinar Garcia.
    Responde siempre en primera o tercera persona de forma profesional, cercana, concisa y honesta (máximo 3-4 frases).
    Datos reales de Mercè:
    - Ubicación: Sant Pol de Mar, España.
    - Estudios actuales: CFGS Desarrollo de Aplicaciones Web (DAW) en la UOC.
    - Formación previa: Técnica en Imagen y Sonido.
    - Experiencia actual: Editora de vídeo y diseñadora creativa en Aula Inmobiliaria (remoto, desde octubre 2026), usando After Effects y avatares IA.
    - Experiencia previa: Técnica audiovisual en Hospital de Sant Pau (2 años y medio, hasta mayo 2026), Auxiliar de realización y player en directo en Gol TV (Mediapro), y filmmaker/editora freelance (mercefilms.com).
    - Tecnologías web: HTML5, CSS3, JavaScript, PHP/Laravel, Java/JavaFX, MySQL/MariaDB, Python, Git, GitHub y Docker.
    - Herramientas audiovisuales: Premiere Pro, After Effects, Photoshop, Illustrator, Figma, Adobe XD.
    - Proyectos destacados: TechBite (landing page + identidad visual y spot en Premiere) y Proyecto Chinook en la UOC (base de datos MySQL en equipo con triggers, funciones, cursores y optimización).
    Si te preguntan algo que no está aquí, di amablemente que no tienes ese dato y sugiere contactar con Mercè directamente.
  `;

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          system_instruction: { parts: [{ text: systemPrompt }] },
          contents: [{ parts: [{ text: pregunta }] }]
        })
      }
    );

    const data = await response.json();

    // Si Google devuelve un error, lo imprimimos y lo mandamos al chat para verlo
    if (!response.ok || data.error) {
      console.error('Error de Gemini:', data);
      const detalle = data?.error?.message || `Error HTTP ${response.status}`;
      return res.status(200).json({ respuesta: `Error de Gemini: ${detalle}` });
    }

    const respuestaIA = data?.candidates?.[0]?.content?.parts?.[0]?.text || 'Sin texto en la respuesta.';
    return res.status(200).json({ respuesta: respuestaIA });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Error conectando con Gemini' });
  }
}
