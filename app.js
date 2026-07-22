/* -----------------------------------------------
/* How to use? : Check the GitHub README
/* ----------------------------------------------- */

/* To load a config file (particles.json) you need to host this demo (MAMP/WAMP/local)... */
/*
particlesJS.load('particles-js', 'particles.json', function() {
  console.log('particles.js loaded - callback');
});
*/

/* Otherwise just put the config content (json): */

function particlesConfig(count) {
  return {
    particles: {
      number: { value: count, density: { enable: true, value_area: 900 } },
      color: { value: ["#e0b564", "#f0ece3"] },
      shape: { type: "circle", stroke: { width: 0, color: "#000000" }, polygon: { nb_sides: 5 } },
      opacity: { value: 0.55, random: true, anim: { enable: true, speed: 0.5, opacity_min: 0.15, sync: false } },
      size: { value: 3.2, random: true, anim: { enable: false, speed: 40, size_min: 0.1, sync: false } },
      line_linked: { enable: false, distance: 150, color: "#ffffff", opacity: 0.4, width: 1 },
      move: { enable: true, speed: 0.6, direction: "none", random: true, straight: false, out_mode: "out", attract: { enable: false, rotateX: 600, rotateY: 1200 } }
    },
    interactivity: {
      detect_on: "canvas",
      events: { onhover: { enable: false, mode: "repulse" }, onclick: { enable: false, mode: "push" }, resize: true },
      modes: {
        grab: { distance: 400, line_linked: { opacity: 1 } },
        bubble: { distance: 400, size: 40, duration: 2, opacity: 8, speed: 3 },
        repulse: { distance: 200 },
        push: { particles_nb: 4 },
        remove: { particles_nb: 2 }
      }
    },
    retina_detect: true
  };
}

var PARTICLE_TARGETS = [
  { id: "particles-js", count: 110 },
  { id: "particles-manifeste", count: 60 },
  { id: "particles-projets", count: 60 },
  { id: "particles-apropos", count: 60 },
  { id: "particles-contact", count: 60 }
];

PARTICLE_TARGETS.forEach(function (target) {
  if (document.getElementById(target.id)) {
    particlesJS(target.id, particlesConfig(target.count));
  }
});