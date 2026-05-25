// ====================== AGRINHO - Plantando o Futuro ======================

let plants = [];
let clouds = [];
let rainDrops = [];
let tractorX = -150;
let isRaining = false;
let score = 0;

function setup() {
  createCanvas(800, 600);
  
  // Criar nuvens
  for (let i = 0; i < 6; i++) {
    clouds.push({
      x: random(width),
      y: random(60, 180),
      speed: random(0.4, 1.1)
    });
  }
}

function draw() {
  // Céu
  background(135, 206, 250);
  
  // Sol
  fill(255, 230, 0);
  noStroke();
  circle(650, 120, 90);
  fill(255, 240, 100);
  circle(650, 120, 70);
  
  // Grama
  fill(34, 139, 34);
  rect(0, 420, width, 180);
  
  // Terra
  fill(139, 90, 43);
  rect(0, 450, width, 150);
  
  // Atualizar e desenhar plantas
  for (let i = 0; i < plants.length; i++) {
    let p = plants[i];
    drawPlant(p);
    
    // Crescimento automático
    if (p.growth < 1.5) {
      p.growth += 0.008;
      if (p.growth > 1.2 && random(1) < 0.02) {
        score++;
      }
    }
  }
  
  // Trator
  drawTractor(tractorX, 430);
  tractorX += 2.2;
  if (tractorX > width + 150) tractorX = -150;
  
  // Nuvens
  for (let cloud of clouds) {
    drawCloud(cloud.x, cloud.y);
    cloud.x += cloud.speed;
    if (cloud.x > width + 100) cloud.x = -150;
  }
  
  // Chuva
  if (isRaining) {
    updateAndDrawRain();
  }
  
  // Interface
  fill(255);
  textSize(32);
  textAlign(CENTER);
  text("🌱 AGRINHO 🌱", width/2, 55);
  
  textSize(18);
  fill(255, 255, 200);
  text(`Plantas colhidas: ${score}`, width/2, 85);
  
  textSize(16);
  fill(255);
  text("Clique na terra para plantar | Pressione R para chuva", width/2, 580);
}

// ====================== DESENHO ======================

function drawPlant(p) {
  let h = 45 * p.growth;
  
  // Caule
  stroke(40, 120, 40);
  strokeWeight(7);
  line(p.x, p.y, p.x, p.y - h);
  
  // Folhas
  fill(34, 150, 34);
  noStroke();
  ellipse(p.x - 13 * p.growth, p.y - h * 0.55, 32 * p.growth, 14 * p.growth);
  ellipse(p.x + 15 * p.growth, p.y - h * 0.7, 28 * p.growth, 13 * p.growth);
  
  // Fruto
  fill(220, 30, 30);
  circle(p.x, p.y - h, 22 * p.growth);
  
  if (p.growth > 1.1) {
    fill(255, 220, 0);
    circle(p.x - 5, p.y - h - 5, 9);
    circle(p.x + 6, p.y - h + 3, 8);
  }
}

function drawCloud(x, y) {
  fill(255, 255, 255, 230);
  noStroke();
  ellipse(x, y, 65, 38);
  ellipse(x + 28, y - 8, 55, 42);
  ellipse(x - 28, y - 5, 50, 40);
}

function drawTractor(x, y) {
  // Corpo
  fill(200, 20, 20);
  rect(x, y, 95, 45, 10);
  
  // Cabine
  fill(30, 40, 90);
  rect(x + 60, y - 22, 38, 28, 5);
  
  // Rodas
  fill(20);
  circle(x + 20, y + 45, 30);
  circle(x + 75, y + 45, 30);
  fill(60);
  circle(x + 20, y + 45, 16);
  circle(x + 75, y + 45, 16);
  
  // Farol
  fill(255, 240, 0);
  rect(x + 88, y + 10, 12, 12);
}

function updateAndDrawRain() {
  if (frameCount % 2 === 0) {
    rainDrops.push({
      x: random(width),
      y: random(-50, 100),
      speed: random(12, 20),
      length: random(12, 20)
    });
  }
  
  stroke(100, 180, 255, 220);
  strokeWeight(2);
  
  for (let i = rainDrops.length - 1; i >= 0; i--) {
    let drop = rainDrops[i];
    line(drop.x, drop.y, drop.x, drop.y + drop.length);
    drop.y += drop.speed;
    
    if (drop.y > height) {
      rainDrops.splice(i, 1);
    }
  }
}

// ====================== INTERAÇÕES ======================

function mousePressed() {
  if (mouseY > 420 && plants.length < 25) {
    plants.push({
      x: mouseX,
      y: 445 + random(-8, 8),
      growth: 0.15
    });
  }
}

function keyPressed() {
  if (key === 'r' || key === 'R') {
    isRaining = !isRaining;
    if (!isRaining) rainDrops = [];
  }
}

function mouseMoved() {
  for (let plant of plants) {
    if (plant.growth < 1.5) {
      plant.growth += 0.003;
    }
  }
}