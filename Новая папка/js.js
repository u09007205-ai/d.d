let score = 0;
let totalPoints = 0;
let energy = 5000;
window.rewardGiven = false;

const levels = [
    { threshold: 0, name: "Yangi boshlovchi", img: "https://img.bgstatic.com/multiLang/image/social/ed5cf65578a2cb17d2f6124f3c342c441727343516660.jpg", color: "#00a2ff", tapValue: 10 },
    { threshold: 100, name: "Tajribali", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSAkL-GeGIENvk7mSZ8mWhYpIWnp5Iu3dSgBA&s", color: "#ffd700", tapValue: 10 },
    { threshold: 200, name: "Boy Hamster", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQiAJUU_gT2pwm2HS_Z2GQ494N3wANyF5MyNQ&s", color: "#2ecc71", tapValue: 10 },
    { threshold: 300, name: "Qirol", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_rhmx_NipgJ8M5qpc709F1Mvq5GDrKgzX9A&s", color: "#e74c3c", tapValue: 10 }
];

function handleTap(event) {
    if (energy <= 0) return;

    // 1. Joriy darajani ballga qarab aniqlash
    let currentLevel = levels.filter(l => totalPoints >= l.threshold).pop();
    let power = currentLevel ? currentLevel.tapValue : 1;

    // 2. Ball qo'shish
    score += power;
    totalPoints += power;
    energy--;

    // 3. UI yangilash
    updateUI();
    spawnEffect(event.clientX, event.clientY, power);
    checkEvolution();

    // 4. 3000 ball bo'lganda 100$ mukofot chiqarish
    if (totalPoints >= 300 && !window.rewardGiven) {
        showReward();
        window.rewardGiven = true;
    }
}

function updateUI() {
    document.getElementById('score').innerText = score.toLocaleString().replace(/,/g, ' ');
    document.getElementById('energy-text').innerText = energy;

    let currentLvl = levels.filter(l => totalPoints >= l.threshold).pop();
    let nextLvl = levels[levels.indexOf(currentLvl) + 1];

    if (nextLvl) {
        let diff = nextLvl.threshold - currentLvl.threshold;
        let earnedInThisLevel = totalPoints - currentLvl.threshold;
        let progressPercent = (earnedInThisLevel / diff) * 100;

        document.getElementById('progress-bar').style.width = Math.min(progressPercent, 100) + "%";
        document.getElementById('next-level-val').innerText = `${earnedInThisLevel} / ${diff}`;
    } else {
        document.getElementById('progress-bar').style.width = "100%";
        document.getElementById('next-level-val').innerText = "MAX LEVEL";
    }
}

function checkEvolution() {
    let currentLevel = levels.filter(l => totalPoints >= l.threshold).pop();
    if (currentLevel) {
        const imgEl = document.getElementById('hamster-img');
        const rankEl = document.getElementById('rank-name');
        const glowEl = document.getElementById('glow');

        if (rankEl.innerText !== currentLevel.name) {
            imgEl.style.opacity = "0";
            setTimeout(() => {
                imgEl.src = currentLevel.img;
                imgEl.style.opacity = "1";
                rankEl.innerText = currentLevel.name;
                glowEl.style.background = `radial-gradient(circle, ${currentLevel.color}44 0%, transparent 70%)`;
                document.documentElement.style.setProperty('--accent-color', currentLevel.color);
            }, 300);
        }
    }
}

function spawnEffect(x, y, val) {
    const num = document.createElement('div');
    num.className = 'tap-num';
    num.innerText = `${val}`;
    num.style.left = `${x - 20}px`;
    num.style.top = `${y - 50}px`;
    document.body.appendChild(num);
    setTimeout(() => num.remove(), 800);

    const wrapper = document.querySelector('.coin-wrapper');
    if (wrapper) {
        wrapper.style.transform = "scale(0.95)";
        setTimeout(() => wrapper.style.transform = "scale(1)", 50);
    }
}

function showReward() {
    const modal = document.getElementById('reward-modal');
    if (modal) modal.style.display = 'flex';
}

function closeModal() {
    const modal = document.getElementById('reward-modal');
    if (modal) modal.style.display = 'none';
    score += 100000; // Bonus ball
    updateUI();
}

setInterval(() => {
    if (energy < 5000) {
        energy++;
        document.getElementById('energy-text').innerText = energy;
    }
}, 1500);