const range=$('#range');
range.innerHTML=products.slice(0,4).map(p=>card(p)).join('');
bindCards(range);
const choices=[
 ['Models & classroom projects','pla','A straightforward starting point for visual models. Choose PLA Matte for a softer, low-gloss surface.','creative'],
 ['Brackets & housings','petg','Consider PETG for practical parts. Print a small section first to check clearances and bed release.','engineering'],
 ['Grips & flexible parts','tpu','Try a flexible material for grips and sleeves. Check whether your extruder can feed TPU before selecting it.','reel-3'],
 ['Jigs & tooling trials','cf','Consider reinforced nylon when stiffness matters. Check drying, nozzle and printer requirements with the grade data sheet.','reel-4']
];
$('.choices').innerHTML=choices.map(([title],i)=>`<button data-choice="${i}"><small>0${i+1}</small>${title}${icon('arrow')}</button>`).join('');
function show(i){
 const [,id,copy,file]=choices[i];
 $$('[data-choice]').forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
 $('.answer').innerHTML=`<img class="${i>1?'single':''}" src="assets/${file}.webp" alt="${choices[i][0]}" loading="lazy"><div><h3>${item(id).name}</h3><p>${copy}</p><a class="text" href="${url(id)}">View filament ${icon('external')}</a></div>`;
}
$$('[data-choice]').forEach((b,i)=>b.onclick=()=>show(i));show(0);
$('#kind').innerHTML=products.filter(p=>p.colours).map(p=>'<option value="'+p.id+'">'+p.name+'</option>').join('');
let mode='class';
function update(){
 const valid=$('#calc').checkValidity();
 const grams=+$('#num').value*+$('#grams').value*(100+Number($('#extra').value))/100;
 const n=Math.ceil(grams/1000),go=$('#transfer');
 $('#estimate').textContent=valid?grams.toLocaleString('en-CA',{maximumFractionDigits:2})+' g  ·  '+n.toLocaleString('en-CA')+' × 1 kg spool'+(n===1?'':'s'):'Check the quantities above';
 go.hidden=!valid||n>9999;go.style.display=go.hidden?'none':'flex';
 if(n>9999&&valid)$('#estimate').textContent+=' — email us for large volumes';
 go.href=url($('#kind').value)+'&qty='+n+'&plan='+mode;
}
$$('[data-plan]').forEach(b=>b.onclick=()=>{
 const farm=b.dataset.plan==='farm';
 if(mode!==b.dataset.plan){
  mode=b.dataset.plan;$('#planTitle').textContent=farm?'Production calculator':'Class project calculator';
  $('#units').textContent=farm?'Parts to print':'Student projects';
  $('#num').value=farm?200:30;$('#grams').value=farm?85:60;$('#extra').value=farm?10:15;$('#kind').value=farm?'petg':'pla';
  $$('.switch button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.plan===mode));update();
 }
 if(b.classList.contains('text'))$('#planner').scrollIntoView();
});
$('#calc').oninput=update;$('#calc').onsubmit=e=>e.preventDefault();update();
