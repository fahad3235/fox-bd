import {spawn} from "node:child_process";import fs from "node:fs";import os from "node:os";import path from "node:path";
const shell=fs.readdirSync(path.join(os.homedir(),".cache/ms-playwright")).find(d=>d.startsWith("chromium_headless_shell"));
const bin=path.join(os.homedir(),".cache/ms-playwright",shell,"chrome-linux","headless_shell");
const url="file://"+path.resolve("index.html");
let pass=0,fail=0;const check=(name,ok)=>{ok?pass++:fail++;console.log(ok?"ok":"FAIL",name);};
for(const width of [1280,390]){
 const port=9850+width%40;
 const chrome=spawn(bin,["--headless","--no-sandbox","--disable-gpu",`--remote-debugging-port=${port}`,"about:blank"],{stdio:"ignore"});
 try{
  let targets;for(let i=0;i<50;i++){try{targets=await(await fetch(`http://127.0.0.1:${port}/json`)).json();break;}catch{await new Promise(r=>setTimeout(r,200));}}
  const ws=new WebSocket(targets[0].webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);
  let id=0;const pending=new Map();const errors=[];const net=[];
  ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id&&pending.has(m.id)){pending.get(m.id)(m);pending.delete(m.id);}
   if(m.method==="Runtime.exceptionThrown")errors.push(m.params.exceptionDetails.text);
   if(m.method==="Network.requestWillBeSent"&&/^https?:/.test(m.params.request.url))net.push(m.params.request.url);};
  const send=(method,params={})=>new Promise(res=>{const i=++id;pending.set(i,res);ws.send(JSON.stringify({id:i,method,params}));});
  await send("Runtime.enable");await send("Network.enable");await send("Page.enable");
  await send("Emulation.setDeviceMetricsOverride",{width,height:900,deviceScaleFactor:1,mobile:width<500});
  await send("Page.navigate",{url});await new Promise(r=>setTimeout(r,800));
  const ev=async expr=>{const r=await send("Runtime.evaluate",{expression:expr,returnByValue:true});return r.result?.result?.value;};
  await ev(`localStorage.clear();location.reload()`);await new Promise(r=>setTimeout(r,600));
  check(`${width} title`,await ev(`document.title.includes("Fox BD")`));
  check(`${width} 7 tabs`,await ev(`document.querySelectorAll("#tabs button").length===7`));
  check(`${width} 7 fact cards`,await ev(`document.querySelectorAll("#main .card").length===7&&document.body.textContent.includes("Vulnerable")`));
  check(`${width} no overflow`,await ev(`document.documentElement.scrollWidth<=${width}+1`));
  await ev(`document.querySelectorAll("#tabs button")[1].click()`);
  check(`${width} lookalikes 5`,await ev(`document.querySelectorAll("#list .card").length===5&&document.body.textContent.includes("Vulpes bengalensis")`));
  await ev(`document.getElementById("q").value="jackal";document.getElementById("q").dispatchEvent(new Event("input"))`);
  check(`${width} search jackal=1`,await ev(`document.querySelectorAll("#list .card").length===1`));
  await ev(`document.querySelectorAll("#tabs button")[2].click()`);
  check(`${width} 10 places`,await ev(`document.querySelectorAll("#list .card").length===10`));
  await ev(`document.getElementById("q").value="panchagarh";document.getElementById("q").dispatchEvent(new Event("input"))`);
  check(`${width} place search=1`,await ev(`document.querySelectorAll("#list .card").length===1`));
  await ev(`document.querySelectorAll("#tabs button")[3].click();
    document.querySelector('[data-clue="tail"] [data-v="blacktip"]').click();
    document.querySelector('[data-clue="ears"] [data-v="big"]').click();
    document.querySelector('[data-clue="size"] [data-v="cat"]').click()`);
  check(`${width} id fox first`,await ev(`document.querySelector("#rank li").textContent.includes("Bengal fox")`));
  check(`${width} size fox`,await ev(`document.getElementById("sizeOut").textContent.includes("Bengal-fox sized")`));
  await ev(`document.querySelectorAll("#tabs button")[4].click()`);
  check(`${width} diet 19% insects`,await ev(`document.body.textContent.includes("19%")&&document.body.textContent.includes("Insects")`));
  await ev(`document.querySelectorAll("#tabs button")[5].click();
    document.querySelector('input[name="date"]').value="2026-12-01";
    document.querySelector('#f button[type="submit"]').click()`);
  check(`${width} empty place rejected`,await ev(`document.getElementById("err").textContent.length>0`));
  await ev(`document.querySelector('input[name="place"]').value="Atwari general area";
    document.querySelector('input[name="count"]').value="2";
    document.querySelector('#f button[type="submit"]').click()`);
  check(`${width} log added`,await ev(`document.body.textContent.includes("Atwari general area")`));
  await ev(`document.querySelectorAll("#tabs button")[6].click()`);
  check(`${width} quiz options 32`,await ev(`document.querySelectorAll("input[type=radio]").length===32`));
  await ev(`FoxCore.QUIZ.forEach((q,i)=>document.querySelector('input[name="q'+i+'"][value="'+q.ans+'"]').click());
    document.querySelector('#qf button[type="submit"]').click()`);
  check(`${width} quiz 8/8`,await ev(`document.getElementById("out").textContent.includes("8 / 8")`));
  await ev(`document.getElementById("lang").click()`);
  check(`${width} BN toggle`,await ev(`document.body.textContent.includes("খেঁকশিয়াল")`));
  check(`${width} 0 page errors`,errors.length===0);
  check(`${width} 0 network`,net.length===0);
  ws.close();
 }finally{chrome.kill();}
}
console.log(`\n${pass}/${pass+fail} passed`);process.exit(fail?1:0);
