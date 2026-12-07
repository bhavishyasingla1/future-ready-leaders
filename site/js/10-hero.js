(function () {
  var btn = document.getElementById('frl-play-btn');
  var video = document.getElementById('frl-invite-video');
  var frame = document.getElementById('frl-video-frame');
  if (!btn || !video) return;
  btn.addEventListener('click', function () {
    video.controls = true;
    video.muted = false;
    frame.classList.add('is-playing');
    var p = video.play();
    if (p && p.catch) p.catch(function () { video.controls = true; });
  });
})();
