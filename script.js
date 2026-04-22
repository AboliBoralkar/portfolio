// Typing Animation
const text = ["Full Stack Developer", "React Developer", "Java Developer"];
let i = 0, j = 0, currentText = "", isDeleting = false;

function type() {
  if (i < text.length) {
    if (!isDeleting && j <= text[i].length) {
      currentText = text[i].substring(0, j++);
    } else if (isDeleting && j >= 0) {
      currentText = text[i].substring(0, j--);
    }

    document.getElementById("typing").innerHTML = currentText;

    if (j === text[i].length) isDeleting = true;
    if (j === 0 && isDeleting) {
      isDeleting = false;
      i++;
    }
  } else {
    i = 0;
  }
  setTimeout(type, 100);
}
type();

// Scroll Reveal
ScrollReveal().reveal('.hero-text, .hero-img', { delay: 200 });
ScrollReveal().reveal('.project-card', { delay: 200, origin: 'bottom', distance: '50px' });
ScrollReveal().reveal('.skill-category', {
  delay: 200,
  distance: '50px',
  origin: 'bottom'
});     