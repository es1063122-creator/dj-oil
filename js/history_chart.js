function drawHistoryChart(dates,prices){

const ctx=document.getElementById("historyChart")

new Chart(ctx,{
type:"line",
data:{
labels:dates,
datasets:[{
label:"경유 가격",
data:prices,
borderColor:"#1e3932",
backgroundColor:"rgba(30,57,50,0.2)",
borderWidth:3,
tension:0.3
}]
}
})
}