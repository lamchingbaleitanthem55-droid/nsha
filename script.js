
//board
let board;
let boardWidth = 360;
let boardHeight = 640;
let context;
let bgMusic = new Audio("KOINA PAIBI CHECKLA.mp3");
bgMusic.volume = 0.5;
bgMusic.loop = true;


//bird
let birdWidth = 40;
let birdHeight = 40;
let birdX = boardWidth/8;
let birdY = boardHeight/2;
let birdImg;

let bird = {
    x : birdX,
    y : birdY,
    width : birdWidth,
    height : birdHeight
}
let pipeArray = [];
let pipeWidth = 64;
let pipeHeight = 512;
let pipeX = boardWidth;
let pipeY = 0;

let topPipeImg;
let bottomPipeImg;

//gameover
let gameOver = false;
let score = 0;

//physic
let velocityx = -2;
let velocityy = 0;
let gravity = 0.4;

window.onload = function() {
    board = document.getElementById("board");
    board.height = boardHeight;
    board.width = boardWidth;
    context = board.getContext("2d");
    bgMusic.play();

    //bird draw
    //context.fillStyle = "green";
    //context.fillRect(bird.x,bird.y,bird.width,bird.height);

    birdImg = new Image();
    birdImg.src = "./nong.png";
    birdImg.onload = function(){
        context.drawImage(birdImg,bird.x,bird.y,bird.width,bird.height);
    }

    topPipeImg = new Image();
    topPipeImg.src = "./niti.png";

    bottomPipeImg = new Image();
    bottomPipeImg.src = "./niti.png";

    requestAnimationFrame(update);
    setInterval(placePipes, 1500);
    document.addEventListener("keydown", moveBird);
    document.addEventListener("keydown",(e)=>{
        if(gameOver &&(
            e.code === "Space" || e.code === "ArrowUp" || e.code === "KeyX"
        )){
            resetGame();
        }
    });
    document.addEventListener("touchstart",() =>{
        if(!gameOver){
            velocityy = -6;

        }else{
            resetGame();
        }
    });
    board.addEventListener("mousedown",() =>{
        if(!gameOver){
            velocityy = -6;

        }else{
            resetGame();
        }
    })
}
function update(){
    if(gameOver){
        bgMusic.pause();
        return;
    }
    if (gameOver){
        return;
    }
    requestAnimationFrame(update);
    context.clearRect(0,0, board.width,board.height);

    //bird
    velocityy += gravity;
    bird.y += velocityy;
    context.drawImage(birdImg,bird.x,bird.y,bird.width,bird.height);
    if (bird.y > board.height){
        gameOver = true;
    }
    //pipe
    for (let i = 0; i<pipeArray.length; i++){
        let pipe = pipeArray[i];
        pipe.x += velocityx;
        context.drawImage(pipe.img,pipe.x,pipe.y,pipe.width,pipe.height);
        if(!pipe.passed && bird.x>pipe.x + pipe.width){
            score += 0.5;
            pipe.passed = true;
        }

        if (detectCollision(bird, pipe)){
            gameOver = true;
        }
    }
    while(pipeArray.length>0 && pipeArray[0].x < -pipeWidth){
        pipeArray.shift();
    }
    //score
    context.fillStyle = "Black";
    context.font="45px sans-serif";
    context.fillText(score, 5,45);
    if(gameOver){
        context.fillText("NOOB",5 , 90);
    }
}

function placePipes(){
    if (gameOver){
        return;
    }
    let randomPipeY = pipeY - pipeHeight/4 - Math.random()*(pipeHeight/2);
    let openingSpace = board.height/4;
    let topPipe = {
        img : topPipeImg,
        x : pipeX,
        y : randomPipeY,
        width : pipeWidth,
        height : pipeHeight,
        passed : false
    }

    pipeArray.push(topPipe);

    let bottomPipe = {
        img : bottomPipeImg,
        x : pipeX,
        y : randomPipeY + pipeHeight + openingSpace,
        width : pipeWidth,
        height : pipeHeight,
        passed : false

    }
    pipeArray.push(bottomPipe);
}

function moveBird(e){
    if (e.code == "Space" || e.code == "ArrowUp" || e.code == "KeyX"){
        velocityy = -6;
    }
}

function detectCollision(a,b){
    return a.x < b.x + b.width && 
           a.x + a.width > b.x &&
           a.y < b.y + b.height &&
           a.y + a.height > b.y;
}
function resetGame(){
    bird.y = birdY;
    velocityy = 0;
    score = 0;
    pipeArray = [];
    gameOver = false;

    bgMusic.currentTime = 0;
    bgMusic.play();

    requestAnimationFrame(update);
}