"use strict";
const normalize=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/đ/g,"d").trim();
function matches(row,query,category,kind){
 const q=normalize(query).split(/\s+/).filter(Boolean);
 return (!category||row.category===category)&&(!kind||row.kind===kind)&&q.every(w=>normalize(row.search).includes(w));
}
if(typeof module!=="undefined")module.exports={normalize,matches};
if(typeof document!=="undefined"){
 const search=document.getElementById("search"),category=document.getElementById("category"),kind=document.getElementById("kind"),count=document.getElementById("count"),rows=[...document.querySelectorAll(".app")];
 function render(){let n=0;for(const r of rows){const show=matches(r.dataset,search.value,category.value,kind.value);r.hidden=!show;if(show)n++}count.textContent=n+" / "+rows.length+" ứng dụng";document.getElementById("empty").hidden=n!==0}
 for(const e of [search,category,kind])e.addEventListener(e===search?"input":"change",render);
 document.getElementById("clear").onclick=()=>{search.value=category.value=kind.value="";render();search.focus()};
 render();
}
