import Reveal from 'reveal.js';
import Notes from 'reveal.js/plugin/notes/notes.esm.js';
import Markdown from 'reveal.js/plugin/markdown/markdown.esm.js';
import Highlight from 'reveal.js/plugin/highlight/highlight.esm.js';
import Search from 'reveal.js/plugin/search/search.esm.js';
import Zoom from 'reveal.js/plugin/zoom/zoom.esm.js';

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

deck.initialize();
