function nextPage(pageNumber) {
    let sections = document.querySelectorAll('.section');
    sections.forEach(section => section.classList.remove('active'));

    document.getElementById('page' + pageNumber).classList.add('active');

    if (pageNumber === 4) {
        startConfetti();
    }
}

function startConfetti() {
    for (let i = 0; i < 50; i++) {
        let confetti = document.createElement('div');
        confetti.classList.add('confetti');

        confetti.style.left = Math.random() * 100 + "vw";
        confetti.style.backgroundColor = randomColor();
        confetti.style.animationDuration = (Math.random() * 3 + 2) + "s";

        document.body.appendChild(confetti);
    }
}

function randomColor() {
    let colors = ["#ff4e50", "#fc913a", "#f9d423", "#ede574", "#e1f5c4"];
    return colors[Math.floor(Math.random() * colors.length)];
}
