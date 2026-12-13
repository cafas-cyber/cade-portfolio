function setup() {
  createCanvas(400, 400);
  noLoop();
}

function draw() {
  background("#10172e");
  noStroke();

  for (let i = 0; i < 35; i++) {
    let x = random(10, width - 10);
    let y = random(10, height - 10);
    let size = random(2, 8);

    fill(random(160, 256));
    circle(x, y, size);
  }
}

function mousePressed() {
  redraw();
}