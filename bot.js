const fetch = require("node-fetch");

const API_URL="https://draw.ar-lottery01.com/WinGo/WinGo_30S/GetHistoryIssuePage.json";

const TOKEN="8685608225:AAH9_ncjvU38F3XxAlnXqbgmwqO7s0rIysU";
const CHAT_ID="-1003558999419";

let last="";

async function send(msg){

await fetch(`https://api.telegram.org/bot${TOKEN}/sendMessage`,{
method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify({
chat_id:CHAT_ID,
text:msg
})
});

}

async function run(){

const res=await fetch(API_URL);
const json=await res.json();

const list=json.data.list;

if(list[0].issueNumber!==last){

last=list[0].issueNumber;

let hist=list.slice(0,10).map(i=>parseInt(i.number)>=5?"BIG":"SMALL");

let big=hist.filter(x=>x==="BIG").length;

let pred=big>=5?"BIG":"SMALL";

let next=(BigInt(list[0].issueNumber)+1n).toString();

send(`🚀 DHARIK AI SIGNAL

Period : ${next}
Prediction : ${pred}`);

}

}

setInterval(run,5000);
