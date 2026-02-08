const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const questionSection = document.getElementById('question-section');
const celebrationSection = document.getElementById('celebration-section');

// Logic to make the "No" button run away
noBtn.addEventListener('mouseover', () => {
    // We only set it to absolute when the "chase" starts
    noBtn.style.position = 'absolute';

    const x = Math.random() * (window.innerWidth - noBtn.offsetWidth - 50);
    const y = Math.random() * (window.innerHeight - noBtn.offsetHeight - 50);

    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;
});

// Logic for clicking "Yes"
yesBtn.addEventListener('click', () => {
    questionSection.classList.add('hidden');
    celebrationSection.classList.remove('hidden');
});