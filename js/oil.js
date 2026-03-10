async function loadOil(){

const res = await fetch(
"https://quiet-recipe-a90f.es5183.workers.dev"
)

const data = await res.json()

const oils = data.RESULT.OIL

const diesel = oils.find(o => o.PRODCD === "D047")
const gasoline = oils.find(o => o.PRODCD === "B027")
const premium = oils.find(o => o.PRODCD === "B034")
const kerosene = oils.find(o => o.PRODCD === "C004")

document.getElementById("diesel").innerHTML =
diesel.PRICE + " 원/L"

document.getElementById("gasoline").innerHTML =
gasoline.PRICE + " 원/L"

document.getElementById("premium").innerHTML =
premium.PRICE + " 원/L"

document.getElementById("kerosene").innerHTML =
kerosene.PRICE + " 원/L"

updateChart(oils)

}