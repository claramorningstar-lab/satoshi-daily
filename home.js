{
const $=i=>document.getElementById(i),norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d');
let cat='all';
const run=()=>{const q=norm($('q').value.trim());let n=0;for(const c of $('list').querySelectorAll('.card')){const ok=(cat==='all'?q||!('lead' in c.dataset):c.dataset.cat===cat)&&c.dataset.t.includes(q);c.hidden=!ok;n+=!!ok}$('none').hidden=n>0};
$('q').oninput=run;
$('cats').onclick=e=>{const b=e.target.closest('button');if(b){cat=b.dataset.k;for(const x of $('cats').children)x.setAttribute('aria-pressed',x===b);run()}};
run();
}
