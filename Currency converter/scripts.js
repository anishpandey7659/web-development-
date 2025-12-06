const dropdowns=document.querySelectorAll(".dropdown select");
const btn=document.querySelector("form button");
const fromCurr=document.querySelector(".from select");
const toCurr=document.querySelector(".to select");
const msg=document.querySelector(".msg");

for (let select of dropdowns) {
  for (currCode in countryList) {
    let newOption = document.createElement("option");
    newOption.innerText = currCode;
    newOption.value = currCode;
    if (select.name === "from" && currCode === "USD") {
      newOption.selected = "selected";
    } else if (select.name === "to" && currCode === "NPR") {
      newOption.selected = "selected";
    }
    select.append(newOption);
  }

  select.addEventListener("change", (evt) => {
    updateFlag(evt.target);
  });
}


const updateFlag = (element) => {
  let currCode = element.value;
  let countryCode = countryList[currCode];
  let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
  let img = element.parentElement.querySelector("img");
  img.src = newSrc;
};


btn.addEventListener("click",async(evt)=>{
    evt.preventDefault();
    let amount=document.querySelector(".amount input");
    let amtVal=amount.value;
    if(amtVal==="" || amtVal<1){
        amtVal=1;
        amount.value="1";

    }
    let fromcode=fromCurr.value;  
    let tocode=toCurr.value;
    console.log(fromcode);
    console.log(tocode);
    let Base_URL=`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${fromcode.toLowerCase()}.json`;
    let response = await fetch(Base_URL);
    let data = await response.json();
    let rate=data[fromcode.toLowerCase()][tocode.toLowerCase()];
    let finalAmount= rate* amount.value;
    msg.innerText=`${amount.value} ${fromcode} = ${finalAmount} ${tocode}`;
    console.log("Enter amount: ",amount);
    console.log("Exchange Rate:",rate);
    console.log('Exchange value:',finalAmount);
})

