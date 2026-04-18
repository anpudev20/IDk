const decreaseBT = document.getElementById("decreaseBT")
const resetBT = document.getElementById("resetBT")
const increaseBT = document.getElementById("increaseBT")
const counterLabel = document.getElementById("counterLabel")

let count = 0;

increaseBT.onclick = function(){
    count++;
    counterLabel.textContent = count;
}

decreaseBT.onclick = function(){
    count--;
    counterLabel.textContent = count;
}

resetBT.onclick = function(){

    count = 0;
    counterLabel.textContent = count;
}
//* Zweiter Part! 

const decreaseBT1 = document.getElementById("decreaseBT1")
const resetBT1 = document.getElementById("resetBT1")
const increaseBT1 = document.getElementById("increaseBT1")
const counterLabel1 = document.getElementById("counterLabel1")

let countt = 0;

decreaseBT1.onclick = function(){
    countt--;
    counterLabel1.textContent = countt;
} 
 
 increaseBT1.onclick = function(){
    countt++;
    counterLabel1.textContent = countt;
}

resetBT1.onclick = function(){

    countt = 0;
    counterLabel1.textContent = countt;
} 
