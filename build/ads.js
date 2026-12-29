// Banner quảng cáo (link affiliate). Sửa chữ ở ADS, sửa vị trí ở PLACE. Thứ tự ngôn ngữ: [Việt, Anh]
const {LINKS}=require('./posts.js');
const ADS={
 make:{shi:'met-moi',h:['Copy, dán hoài mệt chưa?','Tired of copy and paste?'],p:['Make nối Google Sheets, Instagram và email để chúng tự chạy. Kéo thả, không cần code.','Make connects Google Sheets, Instagram and email so they run on their own. Drag and drop, no code.'],b:['Dùng Make miễn phí','Try Make for free'],
  art:'<i></i><u></u><i></i><u></u><i></i>'},
 eleven:{shi:'ngao-ngo',h:['Viết chữ vào, có giọng đọc ra','Type it. Hear it.'],p:['ElevenLabs đọc được tiếng Việt. Nghe thử miễn phí, dùng để kinh doanh thì cần gói trả phí.','ElevenLabs turns text into speech in many languages. Free to try. Commercial use needs a paid plan.'],b:['Nghe thử ElevenLabs','Try ElevenLabs'],
  art:'<i></i>'.repeat(13)}
};
// Bài nào hiện banner nào. Bài không có tên ở đây thì không có banner (elevenlabs-va-make đã có sẵn link trong bài).
const PLACE={'chatbase-cho-shop':'make','ai-goi-dien':'eleven','gamma-hay-canva':'eleven',home:'make','huong-dan-tidio':'make','what-is-an-agent':'make','vietnam-ai-26':'make','vietnam-agent-trust':'make','amazon-instinct':'make','openai-gpt-ada':'eleven','agent-wedding':'eleven','deepmind-oversight':'eleven','fake-skills':'eleven','agent-insider':'eleven'};
const ad=(k,L,up,shape)=>{const a=ADS[k];return `<aside class="ad ad-${k} ${shape}" aria-label="${['Quảng cáo','Advertisement'][L]}"><a rel="sponsored nofollow noopener" target="_blank" href="${LINKS[k]}"><small>${['Quảng cáo · link tiếp thị','Ad · affiliate link'][L]}</small><span class="tx"><b>${a.h[L]}</b><span>${a.p[L]}</span><em>${a.b[L]}</em></span><span class="pc" aria-hidden="true"><span class="fx">${a.art}</span><img src="${up}img/to-shi/${a.shi}.svg" width="400" height="534" alt="" loading="lazy"></span></a></aside>`};
module.exports={ADS,PLACE,ad};
