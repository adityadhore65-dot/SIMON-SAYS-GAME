let gameseq =[];
let userseq = [];

let started = false;
let level=0;

 let h2 = document.querySelector("h2");
let btns =["red","yellow","green","purple"];
document.addEventListener("keypress",function () {
    if(started == false){
        console.log("Game is started");
        started= true;

        levelUp();
    }
});
function gameflash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    }, 250);

}
function userflash(btn){
    btn.classList.add("userflash");
    setTimeout(function(){
        btn.classList.remove("userflash");
    }, 250);

}

function levelUp() {
    userseq = [];
    level++;
h2.innerText = `level ${level}`;
let randIdx= Math.floor(Math.random() * 3);
let randcolor= btns[randIdx];
let randBtn =document.querySelector(`.${randcolor}`);
gameseq.push(randcolor);
console.log(gameseq);
gameflash(randBtn);
}
function checkAns(idx){
    

    if (userseq[idx] === gameseq[idx]){
        if (userseq.length == gameseq.length){
          setTimeout(levelUp,1000);
        }
    }else{
        h2.innerHTML =`Game Over! Your score was <b>${level}</b> <br>Press any key to start .`;
       document.querySelector("body").style.backgroundColor = "red";
        setTimeout(function(){
        document.querySelector("body").style.backgroundColor = "white";

        },150)
        reset();
    }
}

function btnpress(){
console.log(this);
let btn=this;
userflash(btn);
usercolor =btn.getAttribute("id");
userseq.push(usercolor);
checkAns(userseq.length-1);
}

let allbtns =document.querySelectorAll(".btn");
for(btn of allbtns){
    btn.addEventListener("click",btnpress);
}

function reset() {
    started = false;
    level = 0;
    gameseq = [];
    userseq = [];

}
 
