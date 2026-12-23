class DCLogic{constructor(){this.state={}}setState(o){Object.assign(this.state,o);this.up()}
bind(){this.v=this.renderVals();this.b=[];
document.querySelectorAll('[data-x]').forEach(el=>{const it=el.closest('[data-i]');
const q=it?it.dataset.i.split(':'):0;
const get=k=>{const p=k.split('.');if(p.length<2)return this.v[k];const r=this.v[q[1]][+q[2]];return r&&r[p[1]]};
el.dataset.x.split('|').forEach(s=>{const j=s.indexOf('~'),t=s.slice(0,j),x=s.slice(j+1);
if(t.startsWith('on:'))el.addEventListener(t.slice(3),e=>{const f=get(x);f&&f(e)},{passive:t!='on:submit'});
else this.b.push({el,t,x,get,l:null})})});
this.it=[...document.querySelectorAll('[data-i]')].map(el=>[el,...el.dataset.i.split(':')]);this.up()}
up(){this.v=this.renderVals();
for(const[el,,l,i]of this.it){const h=+i>=this.v[l].length;if(el.hidden!=h)el.hidden=h}
for(const b of this.b){let ok=1;const s=b.x.replace(/\{\{(.*?)\}\}/g,(_,k)=>{const r=b.get(k);if(r===undefined)ok=0;return r});
if(!ok||s===b.l)continue;const f=b.l===null;b.l=s;const e=b.el;
if(b.t=='text'){if(e.textContent!==s)e.textContent=s}
else if(b.t=='show')e.hidden=s!='true';
else if(b.t=='value'){if(e.value!==s)e.value=s}
else if(b.t=='src'){if(!f)e.src=s;}
else if(e.getAttribute(b.t)!==s)e.setAttribute(b.t,s)}}}
