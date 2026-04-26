let cpuGraph
let memoryGraph
let processGraph

function createGraphs(){

cpuGraph=new Chart(document.getElementById("cpuGraph"),{
type:"line",
data:{
labels:[],
datasets:[{
label:"CPU Usage %",
data:[],
borderColor:"#ff4d4d",
backgroundColor:"rgba(255,77,77,0.2)",
fill:true,
tension:0.4
}]
},
options:{animation:{duration:1200}}
})

memoryGraph=new Chart(document.getElementById("memoryGraph"),{
type:"line",
data:{
labels:[],
datasets:[{
label:"Memory Usage %",
data:[],
borderColor:"#4da6ff",
backgroundColor:"rgba(77,166,255,0.2)",
fill:true,
tension:0.4
}]
},
options:{animation:{duration:1200}}
})

processGraph=new Chart(document.getElementById("processGraph"),{
type:"line",
data:{
labels:[],
datasets:[{
label:"Process Count",
data:[],
borderColor:"#33cc99",
backgroundColor:"rgba(51,204,153,0.2)",
fill:true,
tension:0.4
}]
},
options:{animation:{duration:1200}}
})

}

function loadGraph(){

let device=document.getElementById("deviceSelect").value

fetch("/api/metrics")
.then(res=>res.json())
.then(data=>{

let filtered=data.filter(row=>row.device_id===device)

cpuGraph.data.labels=[]
memoryGraph.data.labels=[]
processGraph.data.labels=[]

cpuGraph.data.datasets[0].data=[]
memoryGraph.data.datasets[0].data=[]
processGraph.data.datasets[0].data=[]

let latest=null

filtered.reverse().forEach((row,index)=>{

cpuGraph.data.labels.push(index)
cpuGraph.data.datasets[0].data.push(row.cpu_usage)

memoryGraph.data.labels.push(index)
memoryGraph.data.datasets[0].data.push(row.memory_usage)

processGraph.data.labels.push(index)
processGraph.data.datasets[0].data.push(row.process_count)

latest=row

})

cpuGraph.update()
memoryGraph.update()
processGraph.update()

if(latest){

document.getElementById("deviceData").innerHTML=
`
<b>Device :</b> ${latest.device_id}<br>
<b>CPU Usage :</b> ${latest.cpu_usage}%<br>
<b>Memory Usage :</b> ${latest.memory_usage}%<br>
<b>Processes :</b> ${latest.process_count}<br>
<b>Prediction :</b> ${latest.prediction}<br>
<b>Suggestion :</b> ${latest.suggestion}
`
}

})

}

function populateDevices(){
  fetch("/api/metrics")
  .then(res=>res.json())
  .then(data=>{
    let devices=[...new Set(data.map(r=>r.device_id))]
    let sel=document.getElementById("deviceSelect")
    sel.innerHTML=devices.map(d=>`<option value="${d}">${d}</option>`).join("")
    loadGraph()
  })
}

createGraphs()

setInterval(loadGraph,5000)

populateDevices()