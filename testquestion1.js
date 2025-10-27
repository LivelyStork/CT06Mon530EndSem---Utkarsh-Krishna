let posX, xSpeed;

function setup(){
    createCanvas(600, 400);
    posX = width/ 2;
    xSpeed = 5;
    fill('limegreen');
}

function draw() {
    background('lightblue');
    circle(posX, height/2, 50);
    if(posX == 575) {
        xSpeed *= -1;
    }

    if(posX == 25) {
        xSpeed *= -1;
    }
    posX += xSpeed;
}