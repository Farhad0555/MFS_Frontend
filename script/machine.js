//get input value from html
function getInputvalue(id){
    const input = document.getElementById(id);
    const value = input.value;
    
    return value;
}

//balance count from inner text

function getPreviousBalance(id){
    const input = document.getElementById(id);
    const value = input.innerText;
    return value;

}

// set balance

function setBalance(value){
    const input = document.getElementById("balance");
    input.innerText =value;

}

// show and hide

function showHide(id){
    // console.log("Show only clicked");
    const addMoney = document.getElementById("addMoney");
    const cashout = document.getElementById("cashout");
    const history = document.getElementById("history");
    //add class list hidden
addMoney.classList.add("hidden");
cashout.classList.add("hidden");
history.classList.add("hidden");
// remove class list from parameter id given

const selectIteam = document.getElementById(id);
selectIteam.classList.remove("hidden");


}