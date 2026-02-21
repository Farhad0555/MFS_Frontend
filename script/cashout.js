
document.getElementById("cashoutbtn").addEventListener("click" , function(){
    // cashout number collect
    const cashoutnumberInput = getInputvalue("cashoutnumber");
    // cashout number amount
    const cashoutamount = getInputvalue("cashoutamount");
    //balance count
    const previousBalance = getPreviousBalance("balance");
    //new balance
    const newBalance = Number(previousBalance)-Number(cashoutamount);
    const pin = getInputvalue("cashoutPIN");
   if(newBalance <0 && pin==="1234"){
    alert("Invalid tnx ");
    return;
   }else{
      alert("Cash out successfull");
      const previousBalanceset =document.getElementById("balance");
    //   previousBalanceset.innerText = newBalance;
    setBalance(newBalance);
    const historyContainer = document.getElementById("historyContainer");
    const newHistory = document.createElement("div");
    newHistory.innerHTML =`
     <div class="transactionCard p-5 bg-base-100">
      <p> Cash out successfull at ${new Date()} and current balance : ${newBalance}</p>
     </div>
    `
    historyContainer.append(newHistory);


   }

})


















// document.getElementById("cashoutbtn").addEventListener("click" , function(){

// // cashout number collect
// const cashoutnumberInput =document.getElementById("cashoutnumber");
// const cashoutnumber = cashoutnumberInput.value;

// // cashout number amount

// const cashoutamountInput = document.getElementById("cashoutamount");

// const cashoutamount= cashoutamountInput.value;

// //balance count

// const balanceInnertext = document.getElementById("balance");
// const balancePrevious = balanceInnertext.innerText;

// //new balance

// const newBalance = Number(balancePrevious)-Number(cashoutamount);

// if(newBalance <0){
//     alert("Invalid tnx");
//     return;
// }


// //get pin

// const cashoutPininput = document.getElementById("cashoutPIN");

// const cashoutPIN= cashoutPininput.value;

// if(cashoutPIN==="1234"){
//     alert("CashOut Success");
//     balanceInnertext.innerText=newBalance;
//     console.log(newBalance);
// }else{
//     alert("CashOut fail");
//     return;
// }

// })

