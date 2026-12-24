// Hình bìa các bài. Khóa = id bài. Thêm bài mới: thêm một mục {alt:[Việt,Anh],svg:`...`} rồi chạy node build/build.js
const Y='#ffb81c',O='#e8590c',R='#c93a00',K='#221711',B='#6b3a1c',G='#8b95a1',S='#d5dae0',P='#ffe9a8',W='#fff',A='#ff9d5c';
const SK={silver:['#aeb6c0',G,S,Y],orange:['#ff8a3d',O,A,P],gold:[Y,'#e09a00',P,W],dark:['#4a3a30','#33261e','#5c4a3e',O]};
const r=(x,y,w,h,f,q=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${f}"/>`;
const c=(x,y,q,f)=>`<circle cx="${x}" cy="${y}" r="${q}" fill="${f}"/>`;
const p=(d,f)=>`<path d="${d}" fill="${f}"/>`;
const l=(d,s,w=8)=>`<path d="${d}" stroke="${s}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
const EYE={smile:'M-29-38q8-13 16 0M11-38q8-13 16 0',flat:'M-30-42h18M12-42h18',mad:'M-32-50l20 9M32-50l-20 9',o:'M-21-42v.1M21-42v.1'};
// robot(x, y, cỡ, màu, {arms:[đường tay], eye, legs}) ; gốc tọa độ ở cổ, chân chạm đất tại y+201*cỡ
const robot=(x,y,s,k='silver',o={})=>{const[b,d,h,e]=SK[k],ey=o.eye||'smile';return `<g transform="translate(${x} ${y}) scale(${s})">`+(o.legs===0?'':`<ellipse cx="0" cy="206" rx="80" ry="11" fill="${K}" opacity=".28"/>`+l('M-27 135v64M27 135v64','#5c6470',20))+(o.arms||['M-54 48q-30 24-24 62','M54 48q30 24 24 62']).map(a=>l(a,d,18)).join('')+r(-58,12,116,138,b,24)+p('M-58 36a24 24 0 0 1 24-24h20v138h-20a24 24 0 0 1-24-24Z',d)+l('M0-86v-24','#5c6470',6)+c(0,-116,11,o.ball||(k==='orange'?Y:O))+r(-74,-58,14,34,d,6)+r(60,-58,14,34,d,6)+r(-67,-86,134,92,h,30)+r(-49,-68,98,54,K,20)+l(EYE[ey],e,ey==='o'?18:7)+(o.in||'')+'</g>'};
const env=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${r(-38,-26,76,52,W,7)}${l('M-32-20L0 6 32-20',O,6)}</g>`;
const box=(x,y,w,h,f,t)=>r(x,y,w,h,f,6)+r(x+w/2-7,y,14,h,t);
const ground=f=>p('M0 372Q400 340 800 372V450H0Z',f);
const rays=(x,y,f)=>`<g fill="${f}">`+Array.from({length:12},(_,i)=>{const a=i*Math.PI/6,q=.13,t=n=>`${(x+900*Math.cos(n)).toFixed(0)} ${(y+900*Math.sin(n)).toFixed(0)}`;return `<path d="M${x} ${y}L${t(a-q)}L${t(a+q)}Z"/>`}).join('')+'</g>';
const star=(x,y,s,f)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0-12Q2-2 12 0 2 2 0 12-2 2-12 0-2-2 0-12Z" fill="${f}"/>`;
const heart=(x,y,s,f)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0 16C-26-2-18-20-8-20-2-20 0-14 0-12 0-14 2-20 8-20 18-20 26-2 0 16Z" fill="${f}"/>`;
const bg=f=>`<rect width="800" height="450" fill="${f}"/>`;
const stars=f=>[[60,60,1],[170,120,.7],[300,50,.8],[520,70,1],[650,40,.7],[740,130,1],[400,110,.6]].map(a=>star(...a,f)).join('');
const flowers=()=>Array.from({length:15},(_,i)=>{const a=Math.PI*(1+i/14),x=(400+235*Math.cos(a)).toFixed(0),y=(262+215*Math.sin(a)).toFixed(0);return c(x,y,i%2?20:27,[Y,W,A][i%3])+c(x,y,8,i%3?O:R)}).join('');
const shop=(x,on)=>r(x,170,150,200,on?W:'#4a3a30',8)+r(x+18,232,114,92,on?Y:'#2e221b',6)+r(x-8,150,166,34,on?R:'#5c4a3e',6)+[0,1,2,3].map(i=>p(`M${x-8+i*41.5} 184h41.5v8a20.75 20.75 0 0 1-41.5 0Z`,on?(i%2?W:O):(i%2?'#4a3a30':'#6a584c'))).join('');
const ART={
'elevenlabs-va-make':{alt:['Một robot nói vào micro với sóng âm tỏa ra, một robot khác chạy đi giao thư và gói hàng','One robot speaks into a microphone as sound waves spread, another dashes off with mail and a parcel'],svg:bg(O)+rays(225,210,'#f06a1e')+p('M430 0H800V450H350Z',Y)+p('M0 385H800V450H0Z',K)
 +robot(150,196,.95,'silver',{ball:Y,arms:['M-54 48q-34 20-22 60','M54 48q36 8 62-8']})+l('M262 388V214',K,10)+r(240,140,44,78,W,22)+l('M242 166h40M242 186h40',O,5)+l('M308 150q22 30 0 62M334 128q40 52 0 106M360 106q58 74 0 150',W,11)
 +`<g transform="rotate(9 600 230)">${robot(590,196,.95,'orange',{ball:R,arms:['M-54 48q-42 10-60 44','M54 44q40-6 66-26'],legs:0})+l('M566 326l-44 34M618 326l22 42','#5c6470',19)}</g>`+env(718,176,1.15)+box(476,268,66,58,W,O)+l('M462 150h-44M444 226h-50M452 350h-60',W,9)},
'amazon-instinct':{alt:['Robot trợ lý xem kệ hàng, dây chắn ngăn nó với quầy thanh toán do robot khác giữ','An assistant robot browses the shelves while a rope keeps it from a checkout run by another robot'],svg:bg('#ffd96b')+rays(372,190,'#ffe39a')+ground(O)+r(36,70,216,318,B,10)+r(50,84,188,290,'#8a4a22')
 +[172,266,360].map((b,i)=>r(44,b,200,11,'#4a2712')+[[58,50,56],[116,48,40],[172,56,64]].map(([x,w,h],j)=>box(x,b-h,w,h,...[[Y,O],[W,Y],[S,G],[A,R]][(i+j)%4])).join('')).join('')
 +robot(372,206,.92,'silver',{arms:['M-54 48q-34-4-60-34','M54 48q30 20 38 50']})+p('M438 92l-16 22 34-10Z',W)+r(430,24,104,82,W,20)+box(454,42,56,50,Y,O)
 +l('M598 110v270M772 110v270',B,9)+r(590,70,190,28,R)+[0,1,2,3,4].map(k=>p(`M${590+k*38} 98h38v12a19 19 0 0 1-38 0Z`,k%2?W:O)).join('')+robot(685,236,.8,'orange')+r(584,306,202,104,B,8)+r(576,294,218,18,'#4a2712',6)+r(650,330,70,48,Y,7)+r(650,341,70,10,K)+r(659,360,26,7,W,3)
 +l('M478 304Q518 362 558 304',R,12)+[478,558].map(x=>`<ellipse cx="${x}" cy="418" rx="24" ry="8" fill="${K}"/>`+l(`M${x} 416V300`,K,10)+c(x,294,12,S)).join('')},
'agent-wedding':{alt:['Hai robot nắm tay dưới cổng hoa, quanh là trái tim','Two robots hold hands under a flower arch, surrounded by hearts'],svg:bg('#b83200')+rays(400,230,'#c93a00')+c(400,240,190,O)+ground(K)+l('M165 392V262a235 215 0 0 1 470 0v130',W,18)+p('M432 106Q490 34 548 106L590 392H520Z','#fff8')+flowers()
 +robot(312,204,.92,'silver',{ball:Y,arms:['M-54 48q-30 24-24 62','M54 48q24 30 46 34'],in:p('M0 32l-26-14v28ZM0 32l26-14v28Z',K)+c(0,32,7,O)})+robot(488,204,.92,'orange',{arms:['M-54 48q-24 30-46 34','M54 48q30 24 24 62'],in:[-30,0,30].map(x=>c(x,-88,15,W)+c(x,-88,6,Y)).join('')})+p('M436 288h104l34 106H402Z',W)
 +heart(400,120,1.7,Y)+heart(90,130,1.3,Y)+heart(706,170,1.5,Y)+heart(64,270,.8,A)+heart(738,300,.9,A)},
'deepmind-oversight':{alt:['Robot bảo vệ to lớn giơ khiên chặn một phong thư có móc câu, che cho robot nhỏ phía sau','A large guard robot raises a shield against a baited envelope, protecting a small robot behind it'],svg:bg(K)+stars('#6a584c')+c(330,220,200,'#43261a')+ground(R)
 +robot(140,268,.6,'gold',{eye:'o'})+robot(330,176,1.12,'silver',{eye:'flat',arms:['M-54 48q-34 24-20 66','M54 48q34 8 58 14']})+p('M480 118q48-8 72-34 24 26 72 34v84q0 82-72 116-72-34-72-116Z',O)+p('M496 132q36-8 56-26 20 18 56 26v70q0 68-56 96-56-28-56-96Z',Y)+l('M522 198l24 26 40-52',K,15)
 +l('M640 160l22-16M646 210h30M640 256l22 16',W,9)+env(724,214,1.1)+l('M724 0v158',G,5)+l('M724 158v18q0 20-18 20t-16-16',S,8)},
'fake-skills':{alt:['Robot mở hộp quà và một con bọ chui ra, giữa các hộp bình thường','A robot opens a gift box and a bug crawls out, among ordinary boxes'],svg:bg(Y)+rays(560,250,'#ffc84a')+ground(B)+box(40,300,96,88,W,O)+box(62,226,76,74,A,R)+robot(262,200,.95,'silver',{eye:'o',arms:['M-54 48q-40-10-44-52','M54 48q44-10 48-54']})
 +r(462,250,200,140,R,8)+r(546,250,32,140,Y)+`<g transform="rotate(-16 470 236)">${r(452,214,220,34,O,8)+r(546,214,32,34,Y)}</g>`+l('M528 176l-42-22M524 206h-50M606 176l42-22M612 206h50M548 122l-14-30M586 122l14-30',K,9)+`<ellipse cx="567" cy="188" rx="48" ry="62" fill="${K}"/>`+c(567,130,30,K)+l('M567 136v110',O,5)+c(556,126,7,O)+c(578,126,7,O)+c(545,186,9,O)+c(589,206,9,O)+c(589,170,7,O)
 +box(690,316,84,74,W,O)+l('M400 60v54M400 142v.1',R,16)},
'vietnam-ai-26':{alt:['Bốn cửa hàng trên phố đêm, chỉ một cửa hàng sáng đèn và có robot','Four shops on a night street, only one lit up with a robot inside'],svg:bg(K)+stars('#8a6a3a')+c(690,74,34,P)+r(0,370,800,80,'#33261e')+c(302,250,170,'#4a2a10')+[44,228,412,596].map((x,i)=>shop(x,i===1)).join('')
 +r(228,300,150,70,B,4)+`<g>${robot(303,246,.5,'silver',{legs:0,arms:['M-54 48q-30 24-24 62','M54 48q46-10 60-50']})}</g>`+r(222,304,162,16,'#4a2712',5)+p('M222 370h162l44 80H178Z','#ffb81c55')+star(206,140,1.5,Y)+star(404,130,1.2,Y)+star(303,120,1.8,Y)},
'vietnam-agent-trust':{alt:['Robot tập đi xe đạp, phía sau có bàn tay người giữ yên xe','A robot learns to ride a bicycle while a human hand steadies the seat from behind'],svg:bg('#c3cad2')+c(640,100,52,Y)+p('M0 300Q200 210 420 290T800 250V450H0Z','#aeb6c0')+ground(O)
 +[[330,340],[590,340]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="62" fill="none" stroke="${K}" stroke-width="13"/>`+l(`M${x-56} ${y}h112M${x} ${y-56}v112`,G,4)+c(x,y,10,O)).join('')+l('M330 340L390 250H540L455 340ZM330 340H455M390 250L380 226M540 250L590 340M540 250L532 206M532 206h34',R,13)+l('M352 224h58',K,16)
 +robot(415,120,.78,'silver',{legs:0,arms:['M54 48q40 30 86 52']})+l('M405 232L470 290 455 340M430 232L500 300 478 352','#5c6470',16)
 +p('M0 176L176 192V262L0 282Z',B)+r(166,186,30,82,W,6)+p('M194 196h92q18 0 18 16t-18 16h10l48-6q16 0 16 14t-14 16l-78 14h-74Z','#e0a070')+l('M660 200h60M676 240h84',W,8)},
'agent-insider':{alt:['Robot văn phòng cầm phong thư, bóng của nó trên tường hiện ra kẻ xấu với đôi mắt giận dữ','An office robot holds an envelope while its shadow on the wall shows a villain with angry eyes'],svg:bg(O)+p('M250 0H800V372H140Z','#f27a2e')+r(0,372,800,78,K)+`<g fill="#7a2400"><path d="M470 100l-26-60 66 34ZM690 100l26-60-66 34Z"/><rect x="446" y="66" width="268" height="176" rx="58"/><rect x="472" y="226" width="216" height="146" rx="30"/></g>`+l('M512 132l50 24M648 132l-50 24',Y,18)+l('M530 196q50-22 100 0',Y,10)
 +robot(236,176,1.02,'silver',{ball:Y,eye:'o',arms:['M-54 48q-30 24-24 62','M54 48q40 30 64 10']})+env(334,232,1.35)+c(372,204,17,R)+l('M372 196v8M372 212v.1',W,5)+r(28,330,120,14,B,5)+l('M42 344v44M134 344v44',B,10)+r(44,266,86,58,S,8)+r(52,274,70,42,K,4)+r(78,322,18,10,G)},
'what-is-an-agent':{alt:['Bên trái một robot chỉ trả lời tin nhắn, bên phải một robot nhiều tay cùng lúc cầm thư, kính lúp, lịch và bảng việc','On the left a robot only answers messages; on the right a many-armed robot handles mail, search, a calendar and a checklist'],svg:bg(S)+p('M330 0H800V450H270Z',O)+r(0,388,800,62,K)
 +robot(128,222,.82,'gold')+p('M196 168l-22 34 46-16Z',W)+r(178,66,128,108,W,24)+[208,242,276].map(x=>c(x,120,10,G)).join('')
 +robot(556,196,.95,'silver',{ball:Y,arms:['M-54 34q-56-4-88-64','M-54 78q-60 16-92 50','M54 34q56-4 88-64','M54 78q60 16 92 50']})+env(410,138,1.25)+`<circle cx="706" cy="118" r="34" fill="${P}" stroke="${K}" stroke-width="12"/>`+l('M730 144l28 30',K,16)
 +r(362,290,84,82,W,10)+r(362,290,84,24,R,10)+[0,1,2,3,4,5].map(i=>r(374+(i%3)*22,322+(i/3|0)*22,15,14,i===4?O:S,3)).join('')+r(664,284,86,96,W,10)+[0,1,2].map(i=>l(`M676 ${308+i*24}l6 7 11-13`,O,6)+r(704,303+i*24,34,9,G,4)).join('')}
};
for(const k in ART)ART[k].svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="800" height="450">${ART[k].svg}</svg>`;
module.exports={ART,robot};
