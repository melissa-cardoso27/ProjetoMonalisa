function setup() {
createCanvas(800, 800);
}

function draw() {
background("#7D227D");

let cx = 400;
let cy = 400;

fill("#FF9800");
circle(cx, cy, 600); // rosto

// olhos
let olhoEsqX = cx - 90;
let olhoDirX = cx + 90;
let olhoY = cy - 100;

fill("#FFFDFD");
circle(olhoEsqX, olhoY, 90);
circle(olhoDirX, olhoY, 90);

// função pra desenhar pupila limitada
function desenhaPupila(ox, oy) {
let dx = mouseX - ox;
let dy = mouseY - oy;

let distancia = sqrt(dx * dx + dy * dy);

let limite = 15; // quanto a pupila pode se mover

if (distancia > limite) {
dx = (dx / distancia) * limite;
dy = (dy / distancia) * limite;
}

fill(0);
circle(ox + dx, oy + dy, 15);
}

desenhaPupila(olhoEsqX, olhoY);
desenhaPupila(olhoDirX, olhoY);

// nariz
fill("#FFC107");
triangle(cx, cy - 50, cx - 40, cy + 20, cx + 20, cy + 20);


// boca aberta
fill(0);
 ellipse(cx, cy + 100, 150, 100); 
  
// língua rosa
 fill("#FF69B4");
 noStroke();
 ellipse(cx, cy + 130, 80, 40);
 stroke(0); 

// dois dentes brancos 
 fill(255);
 stroke(0);
 strokeWeight(1);
 rect( cx - 27, cy + 55, 25, 30, 5);
 rect( cx + 2, cy + 55, 25, 30, 5); 
  
 // bochechas rosas
 fill(255, 105, 180, 150);
 noStroke();
 ellipse(cx - 180, cy + 20, 80, 50);
 ellipse(cx + 180, cy + 20, 80, 50); 
 stroke(0); 
  
 // óculos
 fill(0, 0, 0, 220);
 stroke(0);
 strokeWeight(3); 
  
// lentes
 ellipse(olhoEsqX, olhoY, 110, 110); 
 ellipse(olhoDirX, olhoY, 110, 110);
 
// ponte
 line(olhoEsqX + 55, olhoY, olhoDirX - 55, olhoY); 
  
// hastes
 line(olhoEsqX - 55, olhoY, olhoEsqX - 100, olhoY); 
 line(olhoDirX + 55, olhoY, olhoDirX + 100, olhoY);
  
// sobrancelhas marcadas e arqueadas
 stroke(101, 67, 33);
 strokeWeight(12);
 line(cx - 135, cy - 170, cx - 45, cy - 190);
 line(cx + 45, cy - 190, cx + 135, cy - 170);
 strokeWeight(1);
}