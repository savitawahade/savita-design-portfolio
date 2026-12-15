{
const opts=[['current','Now'],['sun','Sun and tomato'],['plum','Plum night'],['pink','Bubblegum pop']];
const bar=document.createElement('div');bar.className='palette-switch';bar.setAttribute('role','group');bar.setAttribute('aria-label','Colour option');
const set=k=>{if(k==='current')delete document.documentElement.dataset.palette;else document.documentElement.dataset.palette=k;bar.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.k===k)));};
opts.forEach(([k,l])=>{const b=document.createElement('button');b.type='button';b.dataset.k=k;b.textContent=l;b.onclick=()=>{set(k);try{history.replaceState(null,'','#'+k)}catch(e){location.hash=k}};bar.append(b);});
document.body.append(bar);
const h=(location.hash||'').slice(1);set(opts.some(o=>o[0]===h)?h:'sun');
addEventListener('hashchange',()=>{const k=location.hash.slice(1);if(opts.some(o=>o[0]===k))set(k);});
}