let chart

function updateChart(oils){

const labels=[]
const prices=[]

oils.forEach(o=>{

labels.push(o.PRODNM)

prices.push(o.PRICE)

})

const ctx=document.getElementById("chart")

if(chart) chart.destroy()

chart=new Chart(ctx,{

type:"bar",

data:{

labels:labels,

datasets:[{

label:"유가",

data:prices

}]

}

})

}