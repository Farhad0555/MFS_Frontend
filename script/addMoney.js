

document.getElementById("addmoneybtn").addEventListener("click" , function(){

// get bank name
const selectbank = getInputvalue("selectedBank");
if (selectbank === "Select A Bank"){
    alert("Bank Must need to select");
    return
}
// get bank ac no
const accountNo = getInputvalue("addaccountnumber");
//get amount
const addMoneyAmount = getInputvalue("addMoneyAmount");
//preivious balance
const getPrevious = getPreviousBalance("balance");

// get pin 

const addPIN = getInputvalue("addmoneyPIN");

if(addPIN ==="1234"){
    const newBalance = Number(getPrevious)+Number(addMoneyAmount);
    setBalance(newBalance);
    alert(`Add Money successfull from bank ${selectbank} at ${new Date()} `);
    const historyContainer = document.getElementById("historyContainer");
    const newHistory = document.createElement("div");
    newHistory.innerHTML =`
     <div class="transactionCard p-5 bg-base-100">
      <p> Add Money successfull from bank ${selectbank} at ${new Date()}</p>
     </div>
    `
    historyContainer.append(newHistory);
}else{
    alert("Invalid PIN")
    return;
}




})