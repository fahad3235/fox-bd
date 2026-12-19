(function(){
"use strict";
var C=window.FoxCore,lang=localStorage.getItem("foxbd-lang")||"en",tab="guide";
var T={
sub:{en:"The khēk shial of the open fields — guide, lookalikes, places, ID helper, diet, sighting log & quiz. Fully offline.",bn:"খোলা মাঠের খেঁকশিয়াল — গাইড, দেখতে-একরকম প্রাণী, জায়গা, শনাক্ত সহায়ক, খাবার, দেখার খাতা ও কুইজ। সম্পূর্ণ অফলাইন।"},
tabs:{guide:{en:"Guide",bn:"গাইড"},compare:{en:"Lookalikes",bn:"দেখতে একরকম"},places:{en:"Places & threats",bn:"জায়গা ও হুমকি"},identify:{en:"ID helper",bn:"শনাক্ত সহায়ক"},diet:{en:"Diet explorer",bn:"খাবার অনুসন্ধান"},log:{en:"Sighting log",bn:"দেখার খাতা"},quiz:{en:"Quiz",bn:"কুইজ"}},
search:{en:"Search English / বাংলা / scientific…",bn:"খুঁজুন English / বাংলা / বৈজ্ঞানিক…"},
all:{en:"All",bn:"সব"},place:{en:"Places",bn:"জায়গা"},threat:{en:"Threats",bn:"হুমকি"},
kg:{en:"typical kg",bn:"সাধারণ কেজি"},when:{en:"When / where",bn:"কখন / কোথায়"},
idNote:{en:"A ranking helper, not a certain ID. Never approach, feed or handle a wild fox; photograph from far and leave dens alone.",bn:"এটি ক্রম সাজানোর সহায়ক, নিশ্চিত শনাক্তকরণ নয়। বন্য শিয়ালের কাছে যাবেন না, খাওয়াবেন না, ধরবেন না; দূর থেকে ছবি তুলুন, গর্তে হাত দেবেন না।"},
rank:{en:"Best matches",bn:"সবচেয়ে মিল"},
sizeQ:{en:"Size check — estimated weight (kg)",bn:"আকার যাচাই — আনুমানিক ওজন (কেজি)"},
sizeOut:{invalid:{en:"Enter a weight above 0.",bn:"০-এর বেশি ওজন দিন।"},smaller:{en:"Smaller than a Bengal fox — think mongoose or a cub; do not handle cubs.",bn:"খেঁকশিয়ালের চেয়ে ছোট — বেজি বা ছানা হতে পারে; ছানা ধরবেন না।"},fox:{en:"Bengal-fox sized (1.8–3.6 kg typical). Check the black tail tip.",bn:"খেঁকশিয়ালের আকারের (সাধারণ ১.৮–৩.৬ কেজি)। লেজের কালো ডগা দেখুন।"},between:{en:"Between fox and jackal — civet or a young jackal is possible.",bn:"শিয়াল ও পাতি শিয়ালের মাঝামাঝি — বাগডাশা বা ছোট পাতি শিয়াল হতে পারে।"},jackal:{en:"Jackal-sized (6–14 kg typical), too big for a Bengal fox.",bn:"পাতি শিয়ালের আকারের (সাধারণ ৬–১৪ কেজি), খেঁকশিয়ালের জন্য বড়।"},dog:{en:"Dog-sized — almost certainly not a Bengal fox.",bn:"কুকুরের আকারের — প্রায় নিশ্চিত খেঁকশিয়াল নয়।"}},
dietIntro:{en:"Panchagarh 2024: food was identified in 540 feeding clips. Move the slider to scale those shares to any number of clips. Shares are of identified feeding clips as reported; the rest was not identified — that is shown honestly, not hidden.",bn:"পঞ্চগড় ২০২৪: খাওয়ার ৫৪০টি ক্লিপে খাবার চেনা গেছে। স্লাইডার নাড়িয়ে যেকোনো সংখ্যার ক্লিপে এই ভাগ দেখুন। ভাগগুলো প্রতিবেদনের মতোই; বাকিটা চেনা যায়নি — লুকানো নয়, সৎভাবে দেখানো।"},
clips:{en:"feeding clips",bn:"খাওয়ার ক্লিপ"},
logIntro:{en:"Your private log — stored only in this browser, ships empty. No exact den locations, please: district / general area is enough.",bn:"আপনার ব্যক্তিগত খাতা — শুধু এই ব্রাউজারেই থাকে, খালি অবস্থায় আসে। গর্তের সঠিক অবস্থান নয়: জেলা / সাধারণ এলাকাই যথেষ্ট।"},
date:{en:"Date",bn:"তারিখ"},placeL:{en:"Place (general area)",bn:"জায়গা (সাধারণ এলাকা)"},count:{en:"How many (1–50)",bn:"কয়টি (১–৫০)"},note:{en:"Note (optional)",bn:"নোট (ঐচ্ছিক)"},add:{en:"Add sighting",bn:"দেখা যোগ করুন"},del:{en:"Delete",bn:"মুছুন"},
total:{en:"sightings · animals counted",bn:"বার দেখা · মোট প্রাণী গোনা"},
empty:{en:"No sightings yet. Your first khēk shial at dusk will go here.",bn:"এখনো কোনো দেখা নেই। গোধূলিতে প্রথম খেঁকশিয়াল দেখলেই এখানে আসবে।"},
err:{en:"Please fix: ",bn:"ঠিক করুন: "},
exportB:{en:"Export JSON",bn:"JSON রপ্তানি"},importB:{en:"Import JSON",bn:"JSON আমদানি"},eraseB:{en:"Erase all",bn:"সব মুছুন"},
eraseQ:{en:"Type DELETE to erase the whole log:",bn:"পুরো খাতা মুছতে DELETE লিখুন:"},
importErr:{en:"Import rejected: not a valid fox-bd log.",bn:"আমদানি বাতিল: বৈধ fox-bd খাতা নয়।"},
quizGo:{en:"Check answers",bn:"উত্তর যাচাই"},best:{en:"Best score",bn:"সেরা স্কোর"},score:{en:"You scored",bn:"আপনার স্কোর"}
};
function t(o){return o[lang]||o.en;}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function num(n){return C.fmt(n,lang);}
var main=document.getElementById("main"),tabsEl=document.getElementById("tabs");
function renderTabs(){tabsEl.innerHTML=Object.keys(T.tabs).map(function(k){return '<button type="button" data-tab="'+k+'" class="'+(tab===k?"on":"")+'">'+esc(t(T.tabs[k]))+"</button>";}).join("");
tabsEl.querySelectorAll("button").forEach(function(b){b.onclick=function(){tab=b.dataset.tab;render();};});
document.getElementById("sub").textContent=t(T.sub);
document.getElementById("lang").textContent=lang==="en"?"বাংলা":"English";
document.documentElement.lang=lang==="bn"?"bn":"en";}
function card(html){return '<article class="card">'+html+"</article>";}
function viewGuide(){main.innerHTML='<section class="grid">'+C.FACTS.map(function(f){return card('<div class="icon">'+f.icon+'</div><h2>'+esc(t(f.t))+'</h2><p>'+esc(t(f.b))+'</p><p class="src">'+esc(f.s)+"</p>");}).join("")+"</section>";}
function viewCompare(){main.innerHTML='<input id="q" type="search" placeholder="'+esc(t(T.search))+'" aria-label="search"><section class="grid" id="list"></section>';
var q=document.getElementById("q"),list=document.getElementById("list");
function draw(){var items=C.searchItems(C.COMPARE,q.value,lang);
list.innerHTML=items.length?items.map(function(c){var pct=Math.round(c.kg[1]/25*100);
return card("<h2>"+esc(t(c.name))+'</h2><p class="sci">'+esc(c.sci)+'</p><p>'+esc(t(c.marks))+'</p><p><b>'+esc(t(T.when))+":</b> "+esc(t(c.when))+'</p><div class="bar"><span style="width:'+pct+'%"></span></div><p class="src">'+num(c.kg[0])+"–"+num(c.kg[1])+" "+esc(t(T.kg))+"</p>");}).join(""):card("<p>"+esc(t(T.empty))+"</p>");}
q.oninput=draw;draw();}
function viewPlaces(){var kind="all";
main.innerHTML='<input id="q" type="search" placeholder="'+esc(t(T.search))+'"><div class="chips" id="chips"></div><section class="grid" id="list"></section>';
var q=document.getElementById("q"),list=document.getElementById("list"),chips=document.getElementById("chips");
function drawChips(){chips.innerHTML=["all","place","threat"].map(function(k){return '<button type="button" data-k="'+k+'" class="'+(kind===k?"on":"")+'">'+esc(t(T[k]))+"</button>";}).join("");
chips.querySelectorAll("button").forEach(function(b){b.onclick=function(){kind=b.dataset.k;drawChips();draw();};});}
function draw(){var items=C.searchItems(C.PLACES.filter(function(p){return kind==="all"||p.kind===kind;}),q.value,lang);
list.innerHTML=items.length?items.map(function(p){return card('<p class="tag">'+esc(t(T[p.kind]))+"</p><h2>"+esc(t(p.name))+"</h2><p>"+esc(t(p.note))+"</p>");}).join(""):card("<p>"+esc(t(T.empty))+"</p>");}
q.oninput=draw;drawChips();draw();}
function viewIdentify(){var answers={};
main.innerHTML=card("<p>"+esc(t(T.idNote))+"</p>")+C.CLUES.map(function(cl){return card("<h2>"+esc(t(cl.q))+'</h2><div class="chips" data-clue="'+cl.id+'">'+cl.opts.map(function(o){return '<button type="button" data-v="'+o.v+'">'+esc(t(o))+"</button>";}).join("")+"</div>");}).join("")+
card("<h2>"+esc(t(T.rank))+'</h2><ol id="rank"></ol>')+
card("<h2>"+esc(t(T.sizeQ))+'</h2><input id="kg" type="number" min="0" step="0.1" value="2.5"><p id="sizeOut"></p>');
function drawRank(){var r=C.idRank(answers);document.getElementById("rank").innerHTML=r.map(function(x){var c=C.COMPARE.filter(function(y){return y.id===x.id;})[0];return "<li>"+esc(t(c.name))+" — "+num(x.score)+"</li>";}).join("");}
main.querySelectorAll("[data-clue]").forEach(function(box){box.querySelectorAll("button").forEach(function(b){b.onclick=function(){answers[box.dataset.clue]=b.dataset.v;box.querySelectorAll("button").forEach(function(x){x.classList.toggle("on",x===b);});drawRank();};});});
var kg=document.getElementById("kg");
function drawSize(){document.getElementById("sizeOut").textContent=t(T.sizeOut[C.sizeClass(kg.value)]);}
kg.oninput=drawSize;drawRank();drawSize();}
function viewDiet(){main.innerHTML=card("<p>"+esc(t(T.dietIntro))+'</p><label><span id="clipN"></span> '+esc(t(T.clips))+'</label><input id="clips" type="range" min="10" max="1000" step="10" value="540"><div id="dietList"></div>');
var slider=document.getElementById("clips");
function draw(){var total=+slider.value;document.getElementById("clipN").textContent=num(total);
var counts=C.dietCounts(total);
document.getElementById("dietList").innerHTML=C.DIET.map(function(d,i){return '<div class="dietrow"><span>'+esc(lang==="bn"?d.bn:d.en)+'</span><div class="bar"><span style="width:'+d.pct+'%"></span></div><b>'+num(d.pct)+'% · '+num(counts[i].count)+"</b></div>";}).join("");}
slider.oninput=draw;draw();}
function loadLog(){try{var v=JSON.parse(localStorage.getItem("foxbd-log")||"[]");return Array.isArray(v)?v:[];}catch(e){return[];}}
function saveLog(v){localStorage.setItem("foxbd-log",JSON.stringify(v));}
function today(){var d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");}
function viewLog(){var log=loadLog();
main.innerHTML=card("<p>"+esc(t(T.logIntro))+'</p><form id="f"><label>'+esc(t(T.date))+'<input name="date" type="date" required></label><label>'+esc(t(T.placeL))+'<input name="place" type="text" maxlength="120"></label><label>'+esc(t(T.count))+'<input name="count" type="number" min="1" max="50" value="1"></label><label>'+esc(t(T.note))+'<input name="note" type="text" maxlength="300"></label><button class="primary" type="submit">'+esc(t(T.add))+'</button><p id="err" role="alert"></p></form>')+
card('<p id="tot"></p><div id="entries"></div><div class="row"><button id="exp" type="button">'+esc(t(T.exportB))+'</button><label class="filebtn">'+esc(t(T.importB))+'<input id="imp" type="file" accept="application/json" hidden></label><button id="erase" type="button">'+esc(t(T.eraseB))+"</button></div>");
function draw(){var animals=log.reduce(function(s,x){return s+Number(x.count||0);},0);
document.getElementById("tot").textContent=num(log.length)+" / "+num(animals)+" — "+t(T.total);
document.getElementById("entries").innerHTML=log.length?log.map(function(x,i){return '<div class="entry"><span>'+esc(x.date)+" · "+esc(x.place)+" · ×"+num(x.count)+(x.note?" · "+esc(x.note):"")+'</span><button type="button" data-del="'+i+'">'+esc(t(T.del))+"</button></div>";}).join(""):"<p>"+esc(t(T.empty))+"</p>";
main.querySelectorAll("[data-del]").forEach(function(b){b.onclick=function(){log.splice(+b.dataset.del,1);saveLog(log);draw();};});}
document.getElementById("f").onsubmit=function(e){e.preventDefault();var fd=new FormData(e.target);
var x={date:fd.get("date"),place:String(fd.get("place")||"").trim(),count:Number(fd.get("count")),note:String(fd.get("note")||"").trim()};
var errs=C.validateSighting(x,today());
if(errs.length){document.getElementById("err").textContent=t(T.err)+errs.join(", ");return;}
log.push(x);log.sort(function(a,b){return a.date<b.date?1:-1;});saveLog(log);e.target.reset();document.getElementById("err").textContent="";draw();};
document.getElementById("exp").onclick=function(){var blob=new Blob([JSON.stringify(log,null,2)],{type:"application/json"});var a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="fox-bd-sightings.json";a.click();URL.revokeObjectURL(a.href);};
document.getElementById("imp").onchange=function(e){var file=e.target.files[0];if(!file)return;file.text().then(function(txt){var parsed;try{parsed=JSON.parse(txt);}catch(err){parsed=null;}
var valid=C.validateImport(parsed,today());
if(!valid){document.getElementById("err").textContent=t(T.importErr);return;}
log=valid;saveLog(log);draw();});};
document.getElementById("erase").onclick=function(){if(prompt(t(T.eraseQ))==="DELETE"){log=[];saveLog(log);draw();}};
draw();}
function viewQuiz(){var best=Number(localStorage.getItem("foxbd-best")||0);
main.innerHTML=card('<p>'+esc(t(T.best))+": "+num(best)+" / "+num(C.QUIZ.length)+'</p><form id="qf">'+C.QUIZ.map(function(q,i){return "<fieldset><legend>"+num(i+1)+". "+esc(t(q.q))+"</legend>"+q.opts.map(function(o,j){return '<label class="opt"><input type="radio" name="q'+i+'" value="'+j+'"> '+esc(t(o))+"</label>";}).join("")+'<p class="why" id="why'+i+'"></p></fieldset>';}).join("")+'<button class="primary" type="submit">'+esc(t(T.quizGo))+'</button><p id="out"></p></form>');
document.getElementById("qf").onsubmit=function(e){e.preventDefault();var picked=C.QUIZ.map(function(q,i){var el=document.querySelector('input[name="q'+i+'"]:checked');return el?Number(el.value):-1;});
var s=C.quizScore(picked);
C.QUIZ.forEach(function(q,i){document.getElementById("why"+i).textContent=(picked[i]===q.ans?"✓ ":"✗ ")+t(q.why);});
if(s>best){best=s;localStorage.setItem("foxbd-best",String(best));}
document.getElementById("out").textContent=t(T.score)+": "+num(s)+" / "+num(C.QUIZ.length);};
}
function render(){renderTabs();({guide:viewGuide,compare:viewCompare,places:viewPlaces,identify:viewIdentify,diet:viewDiet,log:viewLog,quiz:viewQuiz})[tab]();}
document.getElementById("lang").onclick=function(){lang=lang==="en"?"bn":"en";localStorage.setItem("foxbd-lang",lang);render();};
render();
})();
