// ==========================================================================
// 1. TIMECODE EN TIEMPO REAL AL HACER SCROLL
// Simula un código de tiempo de 25 fps (formato HH:MM:SS:FF) según bajas por la web
// ==========================================================================
const timecodeEl = document.getElementById('timecode-display');

window.addEventListener('scroll', () => {
  if (!timecodeEl) return;

  const scrollTop = window.scrollY;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const progress = maxScroll > 0 ? scrollTop / maxScroll : 0;

  // Simulamos que el CV entero dura 90 segundos (2250 fotogramas a 25fps)
  const totalFrames = Math.floor(progress * 90 * 25);
  const frames = totalFrames % 25;
  const totalSeconds = Math.floor(totalFrames / 25);
  const seconds = totalSeconds % 60;
  const minutes = Math.floor(totalSeconds / 60) % 60;
  const hours = Math.floor(totalSeconds / 3600);

  const pad = (n) => String(n).padStart(2, '0');
  timecodeEl.textContent = `${pad(hours)}:${pad(minutes)}:${pad(seconds)}:${pad(frames)}`;
});

// ==========================================================================
// 2. ABRIR Y CERRAR EL PANEL DEL ASISTENTE IA
// ==========================================================================
const aiDrawer = document.getElementById('ai-drawer');
const openChatBtn = document.getElementById('open-chat-btn');
const floatingChatBtn = document.getElementById('floating-chat-btn');
const closeChatBtn = document.getElementById('close-chat-btn');

function openDrawer() {
  if (!aiDrawer) return;
  aiDrawer.classList.add('open');
  aiDrawer.setAttribute('aria-hidden', 'false');
}

function closeDrawer() {
  if (!aiDrawer) return;
  aiDrawer.classList.remove('open');
  aiDrawer.setAttribute('aria-hidden', 'true');
}

if (openChatBtn) openChatBtn.addEventListener('click', openDrawer);
if (floatingChatBtn) floatingChatBtn.addEventListener('click', openDrawer);
if (closeChatBtn) closeChatBtn.addEventListener('click', closeDrawer);

// ==========================================================================
// 3. COPIAR EMAIL Y MOSTRAR AVISO FLOTANTE (TOAST)
// ==========================================================================
const copyEmailBtn = document.getElementById('copy-email-btn');
const toast = document.getElementById('toast');

if (copyEmailBtn && toast) {
  copyEmailBtn.addEventListener('click', async () => {
    const email = copyEmailBtn.dataset.email;
    try {
      await navigator.clipboard.writeText(email);
      toast.classList.add('show');
      setTimeout(() => toast.classList.remove('show'), 2500);
    } catch (err) {
      console.error('No se pudo copiar el email:', err);
    }
  });
}

// ==========================================================================
// 4. BOTÓN DE GUARDAR CV EN PDF (USA @media print DEL CSS)
// ==========================================================================
const printCvBtn = document.getElementById('print-cv-btn');
if (printCvBtn) {
  printCvBtn.addEventListener('click', () => window.print());
}