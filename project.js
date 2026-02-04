const ConvertButton = document.querySelector(".convert-button");
const currencySelect = document.querySelector(".currency-select");


async function convertValues() {
  const input = document.querySelector(".input-1").value
  const pConvert = document.querySelector(".p-2") //Valor em real//
  const pConverted = document.querySelector(".p-convert-1") // valor convertido //



  const response = await fetch("https://economia.awesomeapi.com.br/last/USD-BRL,EUR-BRL,BTC-BRL,CNY-BRL")
  const data = await response.json()


  // Convertendo os valores da API para Números (Float)
  const dolar = parseFloat(data.USDBRL.ask)
  const euro = parseFloat(data.EURBRL.ask)
  const YuanChine = parseFloat(data.CNYBRL.ask)


  if (currencySelect.value == "Dolar") // Se o valor selecionado for dolar //
    pConverted.innerHTML = new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(input / dolar)




  if (currencySelect.value == "Euro") // Se o valor selecionado for Euro //
    pConverted.innerHTML = new Intl.NumberFormat("de-DE", {
      style: "currency",
      currency: "EUR",
    }).format(input / euro)



  if (currencySelect.value == "Yuan-chinês") // Se o valor selecionado for Yuan chinês //
    pConverted.innerHTML = new Intl.NumberFormat("zh-CN", {
      style: "currency",
      currency: "CNY",
    }).format(input / YuanChine)



  pConvert.innerHTML = new Intl.NumberFormat("pt-BR", { // Valor em real //
    style: "currency",
    currency: "BRL"
  }).format(input)



}

function changeCurrency() {

  const currencyName = document.getElementById("currency-name")
  const currencyImg = document.querySelector(".dólar-img")


  if (currencySelect.value == "Dolar") {
    currencyName.innerHTML = "Dólar Americano"
    currencyImg.src = "./assets/Dolar.png"

  }

  if (currencySelect.value == "Euro") {
    currencyName.innerHTML = "Euro"
    currencyImg.src = "./assets/Euro.png"
  }
  if (currencySelect.value == "Yuan-chinês") {
    currencyName.innerHTML = "Yuan Chinês"
    currencyImg.src = "./assets/libra 1.png"
  }




  convertValues()

}




currencySelect.addEventListener("change", changeCurrency)
ConvertButton.addEventListener("click", convertValues)