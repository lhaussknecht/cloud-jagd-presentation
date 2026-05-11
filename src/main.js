import Reveal from 'reveal.js';
import Notes from 'reveal.js/plugin/notes/notes.esm.js';
import Markdown from 'reveal.js/plugin/markdown/markdown.esm.js';
import Highlight from 'reveal.js/plugin/highlight/highlight.esm.js';
import Search from 'reveal.js/plugin/search/search.esm.js';
import Zoom from 'reveal.js/plugin/zoom/zoom.esm.js';

/**
 * Selbstheilende Bild-Platzhalter.
 *
 * Jeder <div class="placeholder"> mit einem <div class="filename">PFAD</div>
 * wird beim Laden geprüft: existiert die Datei, wird der Platzhalter durch
 * ein <img>-Tag ersetzt. Existiert sie nicht (404), bleibt der Platzhalter
 * mit Dateinamen-Hinweis sichtbar.
 *
 * Damit reicht es, eine Datei unter assets/screenshots/foo.png abzulegen —
 * kein HTML-Edit nötig.
 */
function activatePlaceholders() {
  document.querySelectorAll('.placeholder').forEach(placeholder => {
    const fileEl = placeholder.querySelector('.filename');
    if (!fileEl) return;

    const filename = fileEl.textContent.trim();
    if (!filename) return;

    const probe = new Image();
    probe.onload = () => {
      const isPortrait = probe.naturalHeight > probe.naturalWidth;

      const img = document.createElement('img');
      img.src = filename;
      img.alt = '';
      img.className = 'placeholder-image';

      const orig = placeholder.getAttribute('style') || '';

      if (isPortrait) {
        // Smartphone-Screenshots: in dezentem Phone-Frame zentrieren
        const frame = document.createElement('div');
        frame.className = 'phone-frame';
        if (orig) frame.setAttribute('style', orig);
        img.classList.add('placeholder-image--portrait');
        frame.appendChild(img);
        placeholder.replaceWith(frame);
      } else {
        // Landscape / Diagramme: Container wie bisher füllen
        if (orig) img.setAttribute('style', orig);
        placeholder.replaceWith(img);
      }
    };
    probe.onerror = () => { /* keep placeholder */ };
    probe.src = filename;
  });
}

const deck = new Reveal({
  hash: true,
  controls: true,
  progress: true,
  slideNumber: 'c/t',
  history: true,
  center: false,
  transition: 'fade',
  backgroundTransition: 'fade',
  width: 1280,
  height: 800,
  margin: 0.04,
  minScale: 0.2,
  maxScale: 1.6,
  plugins: [Notes, Markdown, Highlight, Search, Zoom]
});

deck.initialize().then(() => {
  activatePlaceholders();
});
