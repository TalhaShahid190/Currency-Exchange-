
let convertBtn = document.getElementById("convertBtn");
let result = document.getElementById("result");
let dropto = document.getElementById("from")
let dropfrom = document.getElementById("to")
let getdata = async () => {

    let amount = Number(document.getElementById("amount").value);
    let from = document.getElementById("from").value.toLowerCase();
    let to = document.getElementById("to").value.toLowerCase();
    let responce = await fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${from}.min.json`);
    let data = await responce.json();
    let rate = data[from][to];
    let res = amount * rate;
    result.innerText = res.toFixed(2);

}
let dropdawn = async () => {
    let responce = await fetch("https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies.min.json");
    let data = await responce.json();
    for (const key in data) {
        let name = data[key];

        let option2 = document.createElement("option");
        option2.value = key;
        option2.text = `${name}`;
        dropfrom.appendChild(option2);
        let option1 = document.createElement("option");
        option1.value = key;
        option1.text = `${name}`;
        dropto.appendChild(option1);
        
    }
    dropto.value = "usd";
    dropfrom.value = "pkr";
}
dropdawn();




convertBtn.addEventListener("click", getdata);

