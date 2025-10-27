let pokemons = ["Pikachu","Raichu","Bulbasaur","Mewtwo","Charizard"];
let yPos;

function setup(){
    createCanvas(200, 300);
    fill("pink");
    textAlign(CENTER,CENTER);
    textSize(20);
    yPos = 100;
}

function draw() {
    for(let poke = 0; poke<pokemons.length; poke++) {
        text(pokemons[poke], width/2, yPos);
        yPos += 30;
    }

    if(poke>4) {
        fill(0)
        rect(width/2, yPos, 200, 300)
    }
}