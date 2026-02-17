
let totalTime = 25 * 60;
let currentTime = totalTime;
let timerInterval = null;
const progress = document.getElementById("progress");
const timeDisplay = document.getElementById("time");

function updateTimer()
{
    let min = Math.floor(currentTime / 60).toString().padStart(2, '0');
    let sec = (currentTime % 60).toString().padStart(2, '0');
    timeDisplay.textContent = `${min}:${sec}`;
    let dashoffset = 628 - (628 * (totalTime - currentTime) / totalTime);
    progress.style.strokeDashoffset = dashoffset;
    if (currentTime <= 0) { clearInterval(timerInterval); confettiBurst(); }
}

document.getElementById("start").addEventListener("click", () =>
{
    if (timerInterval) return;
    timerInterval = setInterval(() => { currentTime--; updateTimer(); }, 1000);
});
document.getElementById("pause").addEventListener("click", () =>
{
    clearInterval(timerInterval); timerInterval = null;
});
document.getElementById("reset").addEventListener("click", () =>
{
    currentTime = totalTime; updateTimer(); confettiBurst();
});


document.querySelectorAll(".mood-btn").forEach(btn =>
{
    btn.addEventListener("click", () =>
    {
        if (btn.dataset.color == "focus")
        {
            document.body.style.background = "linear-gradient(135deg,#00f0ff,#0055ff)";
            progress.style.stroke = "#00f0ff";
            timeDisplay.style.color = "#00f0ff";
        } else if (btn.dataset.color == "relax")
        {
            document.body.style.background = "linear-gradient(135deg,#b76cff,#6a0dad)";
            progress.style.stroke = "#b76cff";
            timeDisplay.style.color = "#b76cff";
        } else
        {
            document.body.style.background = "linear-gradient(135deg,#ffb800,#ff4000)";
            progress.style.stroke = "#ffb800";
            timeDisplay.style.color = "#ffb800";
        }
    });
});


function confettiBurst()
{
    const particles = document.getElementById("particles");
    for (let i = 0; i < 50; i++)
    {
        let div = document.createElement("div");
        div.style.position = "absolute";
        div.style.width = "5px"; div.style.height = "5px"; div.style.borderRadius = "50%";
        div.style.background = "white"; div.style.top = Math.random() * window.innerHeight + "px";
        div.style.left = Math.random() * window.innerWidth + "px"; div.style.opacity = 1;
        div.style.transition = "all 1s ease-out";
        particles.appendChild(div);
        setTimeout(() =>
        {
            div.style.top = (Math.random() * window.innerHeight - 50) + "px";
            div.style.left = (Math.random() * window.innerWidth - 50) + "px";
            div.style.opacity = 0;
            setTimeout(() => div.remove(), 1000);
        }, 50);
    }
}


const particlesEl = document.getElementById("particles");
for (let i = 0; i < 80; i++)
{
    let p = document.createElement("div");
    p.style.position = "absolute";
    p.style.width = Math.random() * 4 + 2 + "px";
    p.style.height = p.style.width;
    p.style.background = "rgba(255,255,255,0.1)";
    p.style.borderRadius = "50%";
    p.style.top = Math.random() * window.innerHeight + "px";
    p.style.left = Math.random() * window.innerWidth + "px";
    p.style.animation = "float " + (5 + Math.random() * 5) + "s infinite alternate";
    p.style.opacity = Math.random();
    particlesEl.appendChild(p);
}


function magicalParticles()
{
    const particles = document.getElementById("particles");
    for (let i = 0; i < 250; i++) 
    {
        let star = document.createElement("div");
        star.style.position = "absolute";
        let size = Math.random() * 3 + 2;
        star.style.width = star.style.height = size + "px";
        star.style.background = "white";
        star.style.borderRadius = "50%";
        star.style.top = Math.random() * window.innerHeight + "px";
        star.style.left = Math.random() * window.innerWidth + "px";
        star.style.opacity = 0;
        star.style.pointerEvents = "none";
        star.style.transition = "all 10s linear";

        particles.appendChild(star);

       
        setTimeout(() =>
        {
            star.style.top = Math.random() * window.innerHeight + "px";
            star.style.left = Math.random() * window.innerWidth + "px";
            star.style.opacity = Math.random() * 0.8 + 0.2;  
        }, Math.random() * 500); 

        setTimeout(() =>
        {
            star.style.opacity = 0;  // fade
            setTimeout(() => star.remove(), 1500); 
        }, 5000 + Math.random() * 3000); 
    }
}


document.getElementById("start").addEventListener("click", magicalParticles);
document.getElementById("pause").addEventListener("click", magicalParticles);
document.getElementById("reset").addEventListener("click", magicalParticles);

