// Everything is built: show the home screen and start the loop.
import {
  $, drawNg, frame, reset, setMode, size, world,
} from './all.js';

world(0);reset();$('hud').hidden=true;setMode('title');size();$('start').disabled=false;drawNg();
requestAnimationFrame(frame);
