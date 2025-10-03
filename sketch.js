let gatitos = [];
let tulipanes = [];
let sonidosGatos = [];
let sonidosTulipanes = [];
let musicaFinal;

let juegoTerminado = false;

function preload() {
  // 🎵 Carga de sonidos (pon tus archivos reales aquí)
  sonidosGatos[0] = loadSound("gato1.mp3");
  sonidosGatos[1] = loadSound("gato2.mp3");
  sonidosGatos[2] = loadSound("gato3.mp3");

  sonidosTulipanes[0] = loadSound("tulipan1.mp3");
  sonidosTulipanes[1] = loadSound("tulipan2.mp3");
  sonidosTulipanes[2] = loadSound("tulipan3.mp3");

  musicaFinal = loadSound("amor.mp3");
}

function setup() {
  createCanvas(800, 600);

  // Crear gatitos
  for (let i = 0; i < 3; i++) {
    gatitos.push(new Gato(random(100, 700), random(100, 500), i));
  }

  // Crear tulipanes
  for (let i = 0; i < 3; i++) {
    tulipanes.push(new Tulipan(random(100, 700), random(100, 500), i));
  }
}

function draw() {
  background(255, 220, 240);

  if (juegoTerminado) {
    pantallaFinal();
    return;
  }

  // Mostrar gatitos
  for (let g of gatitos) {
    g.mover();
    g.mostrar();
  }

  // Mostrar tulipanes
  for (let t of tulipanes) {
    t.mostrar();
  }

  fill(120, 50, 90);
  textAlign(CENTER);
  textSize(22);
  text("Haz clic en los gatitos 🐱 y tulipanes 🌷 para escuchar su música", width/2, 40);

  // Revisar si ya se tocaron todos
  if (gatitos.every(g => g.tocado) && tulipanes.every(t => t.tocado)) {
    juegoTerminado = true;
    // Detener todos los sonidos
    for (let s of sonidosGatos) s.stop();
    for (let s of sonidosTulipanes) s.stop();

    if (!musicaFinal.isPlaying()) musicaFinal.play();
  }
}

function mousePressed() {
  // Detener todos los sonidos cada vez que tocas un objeto
  for (let s of sonidosGatos) s.stop();
  for (let s of sonidosTulipanes) s.stop();

  for (let g of gatitos) {
    if (g.estaTocado(mouseX, mouseY)) {
      g.tocado = true;
      sonidosGatos[g.id].play();
    }
  }

  for (let t of tulipanes) {
    if (t.estaTocado(mouseX, mouseY)) {
      t.tocado = true;
      sonidosTulipanes[t.id].play();
    }
  }
}

// ----------------------
// CLASE GATO
// ----------------------
class Gato {
  constructor(x, y, id) {
    this.x = x;
    this.y = y;
    this.size = 80;
    this.vx = random(-2, 2);
    this.vy = random(-2, 2);
    this.id = id;
    this.tocado = false;
  }

  mover() {
    this.x += this.vx;
    this.y += this.vy;

    if (this.x < 0 || this.x > width - this.size) this.vx *= -1;
    if (this.y < 0 || this.y > height - this.size) this.vy *= -1;
  }

  mostrar() {
    push();
    translate(this.x, this.y);
    stroke(0);
    fill(this.tocado ? color(200, 100, 255) : color(255, 180, 220));
    ellipse(0, 0, this.size, this.size); // cabeza
    ellipse(-25, -30, 30, 30); // oreja izq
    ellipse(25, -30, 30, 30); // oreja der
    fill(0);
    ellipse(-15, -5, 10, 10); // ojo izq
    ellipse(15, -5, 10, 10); // ojo der
    fill(255, 100, 150);
    triangle(-10, 10, 10, 10, 0, 20); // nariz
    pop();
  }

  estaTocado(mx, my) {
    return dist(mx, my, this.x, this.y) < this.size / 2;
  }
}

// ----------------------
// CLASE TULIPAN
// ----------------------
class Tulipan {
  constructor(x, y, id) {
    this.x = x;
    this.y = y;
    this.size = 60;
    this.id = id;
    this.tocado = false;
  }

  mostrar() {
    push();
    translate(this.x, this.y);
    stroke(0);
    fill(0, 200, 0);
    rect(-5, 0, 10, 40); // tallo
    fill(this.tocado ? color(255, 150, 200) : color(255, 100, 150));
    ellipse(0, -10, this.size, this.size); // flor
    pop();
  }

  estaTocado(mx, my) {
    return dist(mx, my, this.x, this.y) < this.size / 2;
  }
}

// ----------------------
// PANTALLA FINAL
// ----------------------
function pantallaFinal() {
  background(255, 150, 200);
  fill(255);
  textAlign(CENTER, CENTER);
  textSize(32);
  text("💖 Gracias por jugar, mi amor 💖", width/2, height/2);
  textSize(20);
  text("Eres mi gatita favorita 🐱🌷", width/2, height/2 + 50);
}