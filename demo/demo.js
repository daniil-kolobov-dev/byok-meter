import {installMeter} from '../byok-meter.js';
const root='https://fixture.invalid/v1', out=document.querySelector('#view');
const target={fetch:async()=>new Response(JSON.stringify({usage:{prompt_tokens:10,completion_tokens:4}}),{headers:{'Content-Type':'application/json'}})};
const meter=installMeter({target,router:()=>root,price:()=>({input:.00001,output:.00001}),cap:.01,maxOutput:128,onUpdate:s=>{out.textContent=JSON.stringify(s,null,2);}});
document.querySelector('#zero').onclick=()=>meter.setCap(0);
document.querySelector('#try').onclick=async()=>{const r=await target.fetch(root+'/chat/completions',{method:'POST',body:JSON.stringify({model:'fixture',messages:[{role:'user',content:'Demonstrate the meter'}]})});await meter.settled();document.querySelector('#log').textContent=r.ok?'Synthetic response recorded.':await r.text();};
