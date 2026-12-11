const activeVideos = [...document.querySelectorAll('video[data-project]')];

for (const video of activeVideos) {
  const clip = video.closest('.clip');
  const button = clip.querySelector('.play');
  const status = clip.querySelector('.video-status');
  let modernVideo = Boolean(video.dataset.original && video.canPlayType('video/mp4; codecs="hvc1.2.4.L153.B0"') === 'probably');
  if (modernVideo) video.src = video.dataset.original;

  function play() {
    if (video.error) video.load();
    status.hidden = true;
    button.hidden = true;
    video.play().catch(() => { button.hidden = false; });
  }

  button.addEventListener('click', play);
  video.addEventListener('play', () => {
    button.hidden = true;
    status.hidden = true;
    for (const other of activeVideos) if (other !== video && !other.paused) other.pause();
  });
  video.addEventListener('ended', () => { button.hidden = false; });
  video.addEventListener('error', () => {
    if (modernVideo) {
      modernVideo = false;
      video.src = video.dataset.fallback;
      play();
    } else {
      status.hidden = false;
      button.hidden = false;
    }
  });
}
