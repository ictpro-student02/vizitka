// Interaktivní tagy – klíčové oblasti
const tags = document.querySelectorAll('.tag');
const infoBox = document.getElementById('tagInfo');

tags.forEach(tag => {
  tag.addEventListener('click', () => {
    tags.forEach(t => t.classList.remove('active'));
    tag.classList.add('active');

    infoBox.style.opacity = '0';
    setTimeout(() => {
      infoBox.innerHTML = tag.dataset.info;
      infoBox.style.opacity = '1';
    }, 150);
  });
});
