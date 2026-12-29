// Chạy: node build/build.js  (sửa bài trong build/posts.js trước)
const fs=require('fs'),path=require('path'),D=__dirname,OUT=path.dirname(D);
const SITE='https://claramorningstar-lab.github.io/satoshi-daily/'; // đổi khi có tên miền riêng
const {LINKS,AFF,CATS,POSTS,TOOLS}=require('./posts.js');
const {ART}=require('./art.js');
const {COVER,FIG,TOOLIMG}=require('./real.js');
const {PLACE,ad}=require('./ads.js');
const {SEO}=require('./seo.js');
// Tiêu đề trên Google: gắn tên web khi còn đủ chỗ (60 ký tự)
const gt=(p,L)=>{const t=SEO[p.id]?.t[L]||p.title[L];return (t+' | Satoshi Daily').length<=60?t+' | Satoshi Daily':t};
const gd=(p,L)=>SEO[p.id]?.d?.[L]||p.sum[L];
const rd=f=>fs.readFileSync(path.join(D,f),'utf8');
const pick=(h,L)=>h.replace(/<span class="vi">([\s\S]*?)<\/span><span class="en">([\s\S]*?)<\/span>/g,(_,v,e)=>L?e:v);
const esc=s=>s.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d');
const M='January February March April May June July August September October November December'.split(' ');
const day=(s,L)=>{const[y,m,d]=s.split('-').map(Number);return L?`${d} ${M[m-1]} ${y}`:`${d}/${m}/${y}`};
const url=(L,id)=>(L?'en/':'')+(id?(L?'':'bai/')+id+'.html':'');
const posts=[...POSTS].sort((a,b)=>b.date.localeCompare(a.date)),LEAD=posts[0].id; // tin nổi bật = bài mới nhất
const pic=(p,L,up,x='')=>COVER[p.id]?`<img class="pic" src="${up}img/real/cover-${p.id}.jpg" width="1200" height="675" alt="${esc(COVER[p.id][L])}"${x}>`:`<img class="pic" src="${up}img/${p.id}.svg" width="800" height="450" alt="${esc(ART[p.id].alt[L])}"${x}>`;
const real=(p,L,up)=>{const F=FIG[p.id];let n=0;return !F?p.body[L]:p.body[L].replace(/<h2>/g,m=>{const f=F[++n];return f?`<figure class="real"><img src="${up}img/real/${f[0]}.jpg" width="${f[1]}" height="${f[2]}" alt="${esc(f[3][L])}" loading="lazy"><figcaption>${f[3][L]}</figcaption></figure>${m}`:m})};
// Chèn banner trước tiêu đề h2 ở giữa bài (tránh chỗ đã có ảnh); bài không có h2 thì đặt cuối bài
const mid=(p,L,up)=>{const h=real(p,L,up),k=PLACE[p.id];if(!k)return h;const b=ad(k,L,up,'wide in'),c=(p.body[L].match(/<h2>/g)||[]).length,F=FIG[p.id]||{};let t=Math.max(2,Math.ceil(c/2));while(t<=c&&F[t])t++;if(t>c)return h+b;let n=0;return h.replace(/<h2>/g,m=>++n===t?b+m:m)};
const fig=(p,L,up,x)=>(COVER[p.id]||ART[p.id])?pic(p,L,up,x):`<div class="fig c${p.c}${p.fig[L].length>8?' long':''}">${p.fig[L]}</div>`;
const meta=(p,L)=>`<p class="meta"><b>${CATS[p.cat][L]}</b> · <time datetime="${p.date}">${day(p.date,L)}</time></p>`;
const og=id=>COVER[id]?'img/real/cover-'+id+'.jpg':fs.existsSync(path.join(OUT,'img',id+'.png'))?'img/'+id+'.png':'og.png';
fs.mkdirSync(path.join(OUT,'img'),{recursive:true});for(const k in ART)fs.writeFileSync(path.join(OUT,'img',k+'.svg'),ART[k].svg);
// Bài đã có sẵn link aff trong nội dung thì không lặp lại công cụ đó
const aff=(p,L)=>{const T=AFF.filter(a=>!p.body[L].includes(LINKS[a.k]));return !T.length?'':`<aside class="aff"><h2>${['Công cụ để bắt đầu với AI agent','Tools to get started with AI agents'][L]}</h2><p class="note">${['Link tiếp thị liên kết: Satoshi Daily có thể nhận hoa hồng nếu bạn mua, bạn không phải trả thêm.','Affiliate links: Satoshi Daily may earn a commission if you buy, at no extra cost to you.'][L]}</p><ul>${T.map(a=>`<li><a rel="sponsored nofollow noopener" href="${LINKS[a.k]}">${a.n}</a><span>${a.t[L]}</span></li>`).join('')}</ul></aside>`};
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
<meta property="og:image" content="${SITE+og(id||LEAD)}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${up}icon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${up}icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${up}style.css">
${extra}</head>
<body>
${h}
${main}
${pick(rd('footer.html'),L).replaceAll('{{up}}',up)}
</body>
</html>
`;
  const o=path.join(OUT,url(L,id)+(id?'':'index.html'));fs.mkdirSync(path.dirname(o),{recursive:true});fs.writeFileSync(o,f);
}
for(const L of [0,1]){
  const up=L?'../':'';
  const t=posts[0],href=up+url(L,t.id);
  // Trang chủ kiểu báo: cột trái tin mới, giữa bài nổi bật + 2 tin, phải banner + hướng dẫn
  const two=posts.filter(p=>p!==t&&p.cat==='news').slice(0,2),FRONT=[t,...two],guides=posts.filter(p=>p!==t&&p.cat==='guide').slice(0,3);
  const row=p=>`<li><a href="${up}${url(L,p.id)}">${p.title[L]}</a><time datetime="${p.date}">${p.date.slice(8)*1}/${p.date.slice(5,7)*1}</time></li>`;
  const row2=p=>`<li><a href="${up}${url(L,p.id)}">${p.title[L]}</a></li>`;
  const hero=`<div class="front wrap" id="top">
<section class="f-lead"><a href="${href}">${pic(t,L,up)}<div><p class="when">${CATS[t.cat][L]} · <time datetime="${t.date}">${day(t.date,L)}</time></p><h1>${t.title[L]}</h1><p>${t.sum[L]}</p></div></a>
<div class="f-two">${two.map(p=>`<a class="card" href="${up}${url(L,p.id)}">${pic(p,L,up)}${meta(p,L)}<h3>${p.title[L]}</h3></a>`).join('')}</div></section>
<section class="f-new"><h2>${['Vừa lên sóng','Just in'][L]}</h2><ul>${posts.filter(p=>!FRONT.includes(p)).slice(0,6).map(row).join('')}</ul><a class="all" href="#news">${['Xem tất cả bài','See all stories'][L]}</a></section>
<div class="f-side">${PLACE.home?ad(PLACE.home,L,up,'tall')+ad(PLACE.home,L,up,'wide in'):''}<section><h2>${['Mới bắt đầu? Đọc ở đây','New here? Start with these'][L]}</h2><ul>${guides.map(row2).join('')}</ul></section></div>
</div>`;
  const tl=TOOLS.map(t=>`<div class="tool"><img src="${up}img/real/${TOOLIMG[t.k]}.jpg" width="1200" height="800" alt="${['Giao diện','Screenshot of'][L]} ${t.n}" loading="lazy"><h3>${t.n}</h3><p>${t.t[L]}</p><p>${t.p[L]}</p><a class="btn" rel="sponsored noopener" href="${LINKS[t.k]}">${['Xem','Visit'][L]} ${t.n}</a></div>`).join('\n');
  const cats=[['all',['Tất cả','All']],...Object.entries(CATS)].map(([k,v],i)=>`<button data-k="${k}" aria-pressed="${!i}">${v[L]}</button>`).join('');
  const cards=posts.map(p=>card(p,L,up,` data-cat="${p.cat}" data-t="${esc(norm([p.title[L],p.sum[L],p.body[L].replace(/<[^>]+>/g,' ')].join(' ')))}"${FRONT.includes(p)?' data-lead hidden':''}`)).join('\n');
  page(L,'',['Satoshi Daily: tin AI agent mỗi ngày','Satoshi Daily: AI agent news'][L],['Tin tức, hướng dẫn và công cụ AI agent, viết dễ hiểu bằng tiếng Việt và tiếng Anh.','AI agent news, guides and tools in plain English and Vietnamese.'][L],
`<main>
${hero}
<section class="sec" id="news"><div class="wrap">
<div class="peek"><h2>${['Đọc thêm về AI agent','More AI agent stories'][L]}</h2><span class="say">${['Hôm nay AI lại bày trò gì?','What is AI up to today?'][L]}</span><span class="shi"><img src="${up}img/to-shi/liec-xeo.svg" width="400" height="534" alt="${['Tô Shi, linh vật của Satoshi Daily, liếc xéo','Tô Shi, the Satoshi Daily mascot, giving a side-eye'][L]}"></span></div>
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
    const crumb=JSON.stringify({'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Satoshi Daily',item:SITE+url(L,'')},{'@type':'ListItem',position:2,name:p.title[L]}]}).replace(/</g,'\\u003c');
    const src=p.src.length?`<div class="src"><b>${['Nguồn','Sources'][L]}</b><ul>${p.src.map(s=>`<li><a href="${s[1]}">${s[0]}</a></li>`).join('')}</ul></div>`:'';
    const rel=posts.filter(x=>x!==p).sort((a,b)=>(b.cat===p.cat)-(a.cat===p.cat)).slice(0,3);
    page(L,p.id,gt(p,L),gd(p,L),
`<main>${PLACE[p.id]?'<div class="withad">':''}<article id="post">
<a class="back" href="${u}${L?'en/':''}index.html#news">${['← Tất cả tin','← All news'][L]}</a>
${meta(p,L)}
<h1>${p.title[L]}</h1>
<p class="sum">${p.sum[L]}</p>
${fig(p,L,u)}
${mid(p,L,u)}
${src}${aff(p,L)}<a class="back" href="${u}${L?'en/':''}index.html#tools">${['Xem công cụ làm agent →','See agent-building tools →'][L]}</a>
</article>${PLACE[p.id]?ad(PLACE[p.id],L,u,'tall')+'</div>':''}
<section class="more"><h2>${['Đọc tiếp','Read next'][L]}</h2><div class="grid">${rel.map(x=>card(x,L,u)).join('')}</div></section></main>`,
`<script type="application/ld+json">${ld}</script>\n<script type="application/ld+json">${crumb}</script>\n`);
  }
}
fs.writeFileSync(path.join(OUT,'sitemap.xml'),`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${[0,1].flatMap(L=>[`<url><loc>${SITE+url(L,'')}</loc><lastmod>${posts[0].date}</lastmod></url>`,...posts.map(p=>`<url><loc>${SITE+url(L,p.id)}</loc><lastmod>${p.date}</lastmod></url>`)]).join('\n')}\n</urlset>\n`);
fs.writeFileSync(path.join(OUT,'robots.txt'),`User-agent: *\nAllow: /\nSitemap: ${SITE}sitemap.xml\n`);

// Trang lỗi 404 (GitHub Pages tự dùng file này)
fs.writeFileSync(path.join(OUT,'404.html'),`<!DOCTYPE html>
<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Không tìm thấy trang | Satoshi Daily</title><meta name="robots" content="noindex"><base href="${new URL(SITE).pathname}"><link rel="icon" href="icon.svg" type="image/svg+xml"><link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;800&display=swap" rel="stylesheet"><link rel="stylesheet" href="style.css"></head>
<body class="lost"><main><img src="img/to-shi/hoang-hot.svg" width="400" height="534" alt="Tô Shi hoảng hốt"><div><h1>Ơ, trang này bay về hành tinh khác rồi!</h1><p>Tô Shi tìm mãi không thấy. Link có thể bị gõ sai hoặc bài đã đổi địa chỉ.</p><p lang="en">This page has left the planet. The link may be mistyped or the story has moved.</p><a class="btn" href="index.html">Về trang chủ</a> <a class="btn" href="en/index.html" lang="en">English home</a></div></main></body></html>
`);
