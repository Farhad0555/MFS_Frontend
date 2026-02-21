

document.getElementById("login-btn").addEventListener("click", function(){

const numberinput = document.getElementById("input-number");
const contactNumber = numberinput.value ;
console.log(contactNumber);
const pinInput = document.getElementById("input-pin");
const pinInputNumber = pinInput.value ;
console.log(pinInputNumber);
if(contactNumber==="1234" && pinInputNumber==="1234"){
    alert("Login Success");
    window.location.assign("home.html");
}else{
    alert("Login Failed");
    return;
}
})