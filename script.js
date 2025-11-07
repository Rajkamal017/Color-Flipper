const hex = [0,1,2,3,4,5,6,7,8,9,"A","B","C","D","E","F"];
const btn = document.querySelector("button");
const color = document.querySelector(".color");

function getRandomNumber(){
    return Math.floor(Math.random()*hex.length);
}

console.log(getRandomNumber());

btn.addEventListener("click", () => {
    let colorCode = "#";
    for (i=0; i<6; i++){
        colorCode += hex[getRandomNumber()];
        console.log(colorCode)
    }
    document.body.style.backgroundColor = colorCode;
    color.innerText = colorCode;
})

// Right Education Gives wings to Fly

