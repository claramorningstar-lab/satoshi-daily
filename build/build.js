// Chạy: node build/build.js  (sửa bài trong build/posts.js trước)
const fs=require('fs'),path=require('path'),D=__dirname,OUT=path.dirname(D);
const SITE='https://claramorningstar-lab.github.io/satoshi-daily/'; // đổi khi có tên miền riêng
const {LINKS,CATS,POSTS,TOOLS}=require('./posts.js');
const {ART}=require('./art.js');
const rd=f=>fs.readFileSync(path.join(D,f),'utf8'),LEAD='agent-wedding';
const pick=(h,L)=>h.replace(/<span class="vi">([\s\S]*?)<\/span><span class="en">([\s\S]*?)<\/span>/g,(_,v,e)=>L?e:v);
const esc=s=>s.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d');
const M='January February March April May June July August September October November December'.split(' ');
const day=(s,L)=>{const[y,m,d]=s.split('-').map(Number);return L?`${d} ${M[m-1]} ${y}`:`${d}/${m}/${y}`};
const url=(L,id)=>(L?'en/':'')+(id?(L?'':'bai/')+id+'.html':'');
const posts=[...POSTS].sort((a,b)=>b.date.localeCompare(a.date));
const flowers=Array.from({length:17},(_,i)=>{const a=Math.PI*(1+i/16),x=(320+210*Math.cos(a)).toFixed(1),y=(235+200*Math.sin(a)).toFixed(1);return `<circle cx="${x}" cy="${y}" r="${i%2?17:22}" fill="${['#e8590c','#fff','#ff9d5c'][i%3]}"/><circle cx="${x}" cy="${y}" r="6" fill="#ffb81c"/>`}).join('');
const pic=(p,L,up,x='')=>`<img class="pic" src="${up}img/${p.id}.svg" width="800" height="450" alt="${esc(ART[p.id].alt[L])}"${x}>`;
const fig=(p,L,up,x)=>ART[p.id]?pic(p,L,up,x):`<div class="fig c${p.c}${p.fig[L].length>8?' long':''}">${p.fig[L]}</div>`;
const meta=(p,L)=>`<p class="meta"><b>${CATS[p.cat][L]}</b> · <time datetime="${p.date}">${day(p.date,L)}</time></p>`;
const og=id=>fs.existsSync(path.join(OUT,'img',id+'.png'))?'img/'+id+'.png':'og.png';
fs.mkdirSync(path.join(OUT,'img'),{recursive:true});for(const k in ART)fs.writeFileSync(path.join(OUT,'img',k+'.svg'),ART[k].svg);
const card=(p,L,up,x='')=>`<a class="card" href="${up}${url(L,p.id)}"${x}>${fig(p,L,up,' loading="lazy"')}${meta(p,L)}<h3>${p.title[L]}</h3><p>${p.sum[L]}</p></a>`;
function page(L,id,title,desc,main,extra=''){
  const up=(L||id)?'../':'',home=up+(L?'en/index.html':'index.html');
  const other=l=>up+(url(l,id)||'')+(id?'':'index.html');
  let h=pick(rd('header.html'),L).replace('href="#top"',`href="${home}"`).replace('href="#news"',`href="${home}#news"`).replace('href="#tools"',`href="${home}#tools"`)
   .replace(/<button id="lang-vi"[\s\S]*?<\/button><button[\s\S]*?<\/button>/,`<a href="${other(0)}" lang="vi" hreflang="vi" aria-current="${!L}">VI</a><a href="${other(1)}" lang="en" hreflang="en" aria-current="${!!L}">EN</a>`);
  const f=`<!DOCTYPE html>
<html lang="${L?'en':'vi'}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${SITE+url(L,id)}">
<link rel="alternate" hreflang="vi" href="${SITE+url(0,id)}">
<link rel="alternate" hreflang="en" href="${SITE+url(1,id)}">
<meta property="og:site_name" content="Satoshi Daily">
<meta property="og:type" content="${id?'article':'website'}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${SITE+url(L,id)}">
<meta property="og:image" content="${SITE+og(id)}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${up}icon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${up}style.css">
${extra}</head>
<body>
${h}
${main}
${pick(rd('footer.html'),L)}
</body>
</html>
`;
  const o=path.join(OUT,url(L,id)+(id?'':'index.html'));fs.mkdirSync(path.dirname(o),{recursive:true});fs.writeFileSync(o,f);
}
for(const L of [0,1]){
  const up=L?'../':'';
  const hero=pick(rd('hero.html'),L).replace(`href="#${LEAD}"`,`href="${up}${url(L,LEAD)}"`).replace('<g id="flowers"></g>',`<g>${flowers}</g>`);
  const tl=TOOLS.map(t=>`<div class="tool"><h3>${t.n}</h3><p>${t.t[L]}</p><p>${t.p[L]}</p><a class="btn" rel="sponsored noopener" href="${LINKS[t.k]}">${['Xem','Visit'][L]} ${t.n}</a></div>`).join('\n');
  const cats=[['all',['Tất cả','All']],...Object.entries(CATS)].map(([k,v],i)=>`<button data-k="${k}" aria-pressed="${!i}">${v[L]}</button>`).join('');
  const cards=posts.map(p=>card(p,L,up,` data-cat="${p.cat}" data-t="${esc(norm([p.title[L],p.sum[L],p.body[L].replace(/<[^>]+>/g,' ')].join(' ')))}"${p.id===LEAD?' data-lead hidden':''}`)).join('\n');
  page(L,'',['Satoshi Daily: tin AI agent mỗi ngày','Satoshi Daily: AI agent news'][L],['Tin tức, hướng dẫn và công cụ AI agent, viết dễ hiểu bằng tiếng Việt và tiếng Anh.','AI agent news, guides and tools in plain English and Vietnamese.'][L],
`<main>
${hero}
<section class="sec" id="news"><div class="wrap">
<h2>${['Tin AI agent mới nhất','Latest AI agent news'][L]}</h2>
<div class="bar"><input id="q" type="search" aria-label="${['Tìm bài viết','Search stories'][L]}" placeholder="${['Tìm bài viết','Search stories'][L]}"><div id="cats" role="group">${cats}</div></div>
<div id="list">
${cards}
</div><p id="none" hidden>${['Không có bài phù hợp. Thử từ khóa khác.','No matching stories. Try another word.'][L]}</p>
</div></section>
${pick(rd('tools.html'),L).replace('<div id="tl"></div>',`<div id="tl">${tl}</div>`)}
</main>
<script src="${up}home.js"></script>`);
  for(const p of posts){
    const u='../';
    const ld=JSON.stringify({'@context':'https://schema.org','@type':p.cat==='guide'?'Article':'NewsArticle',headline:p.title[L],description:p.sum[L],datePublished:p.date,inLanguage:L?'en':'vi',image:SITE+og(p.id),mainEntityOfPage:SITE+url(L,p.id),author:{'@type':'Organization',name:'Satoshi Daily',url:SITE},publisher:{'@type':'Organization',name:'Satoshi Daily'}}).replace(/</g,'\\u003c');
    const src=p.src.length?`<div class="src"><b>${['Nguồn','Sources'][L]}</b><ul>${p.src.map(s=>`<li><a href="${s[1]}">${s[0]}</a></li>`).join('')}</ul></div>`:'';
    const rel=posts.filter(x=>x!==p).sort((a,b)=>(b.cat===p.cat)-(a.cat===p.cat)).slice(0,3);
    page(L,p.id,p.title[L]+' | Satoshi Daily',p.sum[L],
`<main><article id="post">
<a class="back" href="${u}${L?'en/':''}index.html#news">${['← Tất cả tin','← All news'][L]}</a>
${meta(p,L)}
<h1>${p.title[L]}</h1>
<p class="sum">${p.sum[L]}</p>
${fig(p,L,u)}
${p.body[L]}
${src}<a class="back" href="${u}${L?'en/':''}index.html#tools">${['Xem công cụ làm agent →','See agent-building tools →'][L]}</a>
</article>
<section class="more"><h2>${['Đọc tiếp','Read next'][L]}</h2><div class="grid">${rel.map(x=>card(x,L,u)).join('')}</div></section></main>`,
`<script type="application/ld+json">${ld}</script>\n`);
  }
}
fs.writeFileSync(path.join(OUT,'sitemap.xml'),`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${[0,1].flatMap(L=>[`<url><loc>${SITE+url(L,'')}</loc><lastmod>${posts[0].date}</lastmod></url>`,...posts.map(p=>`<url><loc>${SITE+url(L,p.id)}</loc><lastmod>${p.date}</lastmod></url>`)]).join('\n')}\n</urlset>\n`);
fs.writeFileSync(path.join(OUT,'robots.txt'),`User-agent: *\nAllow: /\nSitemap: ${SITE}sitemap.xml\n`);
