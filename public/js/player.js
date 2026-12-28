// The pop-up video player. The YouTube frame exists only while the pop-up is open,
// so closing it always stops the sound.
const $ = (id) => document.getElementById(id);
const dialog = $('player');

export function play(video) {
  $('player-title').textContent = video.title;
  $('player-channel').textContent = video.channel;
  $('player-link').href = `https://www.youtube.com/watch?v=${video.id}`;
  const frame = document.createElement('iframe');
  frame.src = `https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0&playsinline=1`;
  frame.title = video.title;
  frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
  frame.allowFullscreen = true;
  $('player-frame').replaceChildren(frame);
  dialog.showModal();
}

const stop = () => $('player-frame').replaceChildren();
export const closePlayer = () => { stop(); if (dialog.open) dialog.close(); };
$('player-close').addEventListener('click', closePlayer);
dialog.addEventListener('click', (e) => { if (e.target === dialog) closePlayer(); });
dialog.addEventListener('close', stop); // Also covers the Escape key.
