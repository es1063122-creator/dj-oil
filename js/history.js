async function loadHistory(){

const url =
"https://docs.google.com/spreadsheets/d/e/2PACX-1vS0mxEYExZzIGJQcvkNdp_VM6tMPE5hBDES9nxIeM7RsZNDC3S1JkN_a5pdFQLNpLGqW3vtPQcXIj6d/pub?output=csv"

const res = await fetch(url)
const text = await res.text()

const rows = text.trim().split("\n").slice(1)

let dates=[]
let diesel=[]

rows.forEach(r=>{

const c = r.split(",")

dates.push(c[0])
diesel.push(Number(c[1]))

})

drawHistoryChart(dates,diesel)

}