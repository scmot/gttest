const canvas = document.getElementById('solarCanvas');
const ctx = canvas.getContext('2d');
const centerX = canvas.width / 2;
const centerY = canvas.height / 2;
const sunRadius = 20;

const planets = [
    { name: 'Mercury', distance: 50, radius: 3, speed: 0.02, color: 'gray', angle: 0 },
    { name: 'Venus', distance: 80, radius: 5, speed: 0.015, color: 'yellow', angle: 0 },
    { name: 'Earth', distance: 110, radius: 5, speed: 0.01, color: 'blue', angle: 0 },
    { name: 'Mars', distance: 140, radius: 4, speed: 0.008, color: 'red', angle: 0 }
];

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw sun
    ctx.beginPath();
    ctx.arc(centerX, centerY, sunRadius, 0, Math.PI * 2);
    ctx.fillStyle = 'orange';
    ctx.fill();

    // Draw planets
    planets.forEach(planet => {
        const x = centerX + Math.cos(planet.angle) * planet.distance;
        const y = centerY + Math.sin(planet.angle) * planet.distance;
        ctx.beginPath();
        ctx.arc(x, y, planet.radius, 0, Math.PI * 2);
        ctx.fillStyle = planet.color;
        ctx.fill();
        planet.angle += planet.speed;
    });

    requestAnimationFrame(draw);
}

draw();