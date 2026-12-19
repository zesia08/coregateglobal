/* Business inquiry form: drafts an email locally, never claims server-side submission. */
(()=>{'use strict';
const f=document.getElementById('business-inquiry-form');
if(!f)return;
const dest='zesia@coregateglobal.com';
const q=id=>document.getElementById(id);
const lang=()=>document.documentElement.lang==='zh-CN'?'zh':document.documentElement.lang==='en'?'en':'ko';
const messages={
 ko:{invalid:'필수 입력 항목과 이메일 형식, 개인정보 동의 여부를 확인해 주세요.',mail:'이메일 작성창을 열었습니다. 메일에서 직접 보내기를 눌러야 접수됩니다.',copied:'문의 내용이 복사되었습니다. 이메일에 붙여넣어 전송해 주세요.',copyError:'자동 복사에 실패했습니다. 내용을 선택해 복사해 주세요.'},
 en:{invalid:'Check all required fields, email format and privacy consent.',mail:'Your email draft is ready. Press Send in the email app to complete the inquiry.',copied:'Inquiry copied. Paste it into an email and send.',copyError:'Automatic copy failed. Please copy the text manually.'},
 zh:{invalid:'请核对必填项、邮箱格式及个人信息同意选项。',mail:'已打开邮件草稿，请在邮箱中点击发送以完成咨询。',copied:'咨询内容已复制，请粘贴到邮件中并发送。',copyError:'自动复制失败，请手动复制内容。'}};
function data(){const v=k=>String(f.elements[k]?.value||'').trim();const selected=f.querySelector('input[name="category"]:checked');return {company:v('company'),name:v('name'),email:v('email'),phone:v('phone'),category:selected?.value||'',details:v('details')};}
function valid(){if(!f.checkValidity()){f.reportValidity();q('inquiry-feedback').textContent=messages[lang()].invalid;return false;}q('inquiry-feedback').textContent='';return true;}
function bodyText(){const v=data();return ['[CoreGate Global | 사업 협업 문의]','','회사 / 브랜드: '+v.company,'담당자: '+v.name,'이메일: '+v.email,'연락처: '+(v.phone||'미기재'),'문의 분야: '+v.category,'','[문의 내용]',v.details,'','※ 본 메시지는 홈페이지의 상담 양식에서 작성한 이메일입니다.'].join('\n');}
f.addEventListener('submit',e=>{e.preventDefault();if(!valid())return;const v=data();const subject='[코어게이트글로벌 협업 문의] '+v.category+' / '+v.company;const href='mailto:'+dest+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(bodyText());q('inquiry-feedback').textContent=messages[lang()].mail;window.location.href=href;});
q('inquiry-copy')?.addEventListener('click',async()=>{if(!valid())return;try{await navigator.clipboard.writeText(bodyText());q('inquiry-feedback').textContent=messages[lang()].copied;}catch(e){q('inquiry-feedback').textContent=messages[lang()].copyError+'\n'+bodyText();q('inquiry-feedback').style.whiteSpace='pre-wrap';}});
})();
