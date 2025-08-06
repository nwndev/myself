  const audio = document.getElementById('audioPlayer');
  const links = document.querySelectorAll('.audio-link');
  const star = document.getElementById('star')
  const click2 = document.querySelectorAll('.links')

  links.forEach(link => {
    link.addEventListener('mouseover', () => {
      const sound = link.getAttribute('data-sound');
      audio.src = sound;
      audio.currentTime = 0;
      audio.play();
    });
  });

star.addEventListener('click', () => {
      var sound = new Audio('./assets/sfx/click.mp3');
        sound.play();
})

click2.addEventListener('click', () => {
      var sound = new Audio('./assets/sfx/click.mp3');
        sound.play();
})