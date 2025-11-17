
const counters = document.querySelectorAll('.counter');const speed = 200; // lower = faster

const countUp = (counter) => {
const target = +counter.getAttribute('data-target');
const update = () => {
    const value = +counter.innerText;
    const increment = target / speed;

    if (value < target) {
    counter.innerText = Math.ceil(value + increment);
    requestAnimationFrame(update);
        } else {
    counter.innerText = target;
    }
};
update();
};

 // Trigger only when visible
const observer = new IntersectionObserver((entries) => {
entries.forEach(entry => {
    if (entry.isIntersecting) {
    countUp(entry.target);
     observer.unobserve(entry.target); // run only once
    }
});
});

counters.forEach(counter => {
observer.observe(counter);
});
