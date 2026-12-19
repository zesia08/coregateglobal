(()=>{
'use strict';
const base='/assets/';
const media={
 hero:'media/marinavi-loop.mp4',beauty:'media/beauty-tide-store-plan.webp',beauty2:'media/beauty-tide-studio-plan.webp',product:'media/marinavi-product.webp',model:'media/marinavi-model.webp',
 china:'media/kotra-chengdu-field.webp',china2:'media/kotra-chengdu-delegation.webp',trade:'media/china-commerce-field.webp',logistics:'media/b2b-logistics.webp',live:'media/china-influencer-studio.webp',live2:'media/china-live-host.webp',live3:'media/china-live-product-selection.webp',
 creator:'media/china-influencer-partners.webp',creator2:'media/china-influencer-campaign.webp',education:'media/creator-education-lecture.webp',education2:'media/creator-education-classroom.webp',education3:'media/creator-education-auditorium.webp',event:'cg-img/hero-stage.webp',event2:'cg-img/performance-girls.webp',event3:'cg-img/crowd-day.webp',event4:'cg-img/audience-night.webp',site:'media/jiuguang-facade.webp',about:'media/hero-crossborder.webp'
};
const pic=(id,alt='',type='')=>'<img '+(type?'class="'+type+'" ':'')+'src="'+base+media[id]+'" alt="'+alt+'" loading="lazy">';
const video='<video autoplay muted loop playsinline preload="metadata" poster="'+base+'media/marinavi-still.webp"><source src="'+base+media.hero+'" type="video/mp4"></video>';
const link=(text,route)=>'<a class="cta-link" href="#/'+route+'">'+text+' <span class="round-arrow">↗</span></a>';
const eyebrow=s=>'<span class="eyebrow">'+s+'</span>';
const title=(english,heading,desc)=>'<section class="page-title"><span class="outline-text" aria-hidden="true">'+english+'</span><div class="container">'+eyebrow(english)+'<h1>'+heading+'</h1><p>'+desc+'</p></div></section>';
const block=(english,heading,desc)=>'<div class="section-head">'+eyebrow(english)+'<h2>'+heading+'</h2>'+(desc?'<p>'+desc+'</p>':'')+'</div>';
const photo=(key,caption='',mode='')=>'<figure class="large-image">'+pic(key,caption,mode)+(caption?'<figcaption>'+caption+'</figcaption>':'')+'</figure>';
const bigFeature=(english,heading,desc,which,route,reverse=false)=>'<section class="section"><div class="container"><div class="split-story '+(reverse?'reverse':'')+'"><div class="story-copy">'+eyebrow(english)+'<h2>'+heading+'</h2><p>'+desc+'</p>'+link('자세히 알아보기',route)+'</div><figure class="story-visual">'+pic(which,heading)+'</figure></div></div></section>';
const services=[
 {slug:'entry',num:'01',name:'중국 시장 진출',en:'MARKET ENTRY',subtitle:'첫 판매를 시작하기 전에 확인할 것들',intro:'브랜드 현황을 먼저 확인한 뒤 판매 가능 조건과 현지 진출 경로를 검토합니다.',hero:'china',second:'china2',details:[['제품 검토','제품군, 공급가, 재고, 중국 판매 관련 요건을 확인합니다.'],['진출 방식 협의','바이어 협의, 중국 온라인 판매, 오프라인 체험 등 적합한 경로를 구분합니다.'],['시험 운영 검토','샘플과 거래 조건을 정리한 뒤 실무 테스트 여부를 판단합니다.']]},
 {slug:'distribution',num:'02',name:'한중 유통·B2B',en:'DISTRIBUTION',subtitle:'유통사가 필요로 하는 정보를 먼저 준비합니다',intro:'가격, MOQ, 발주, 물류, 반품, 정산 책임을 협의하는 사업입니다.',hero:'trade',second:'logistics',details:[['공급 조건','한국 공급가격과 목표 판매가, 초기 수량을 구분합니다.'],['거래 진행','제품 정보·샘플·발주 조건과 중국 측 공급 채널을 협의합니다.'],['운영 책임','재고 소유, 출고, 반품과 대금 회수 책임을 문서화합니다.']]},
 {slug:'beauty',num:'03',name:'상하이 K뷰티 매장',en:'BEAUTY EXPERIENCE',subtitle:'한국 브랜드를 직접 경험하는 공간을 준비합니다',intro:'상하이 체험형 매장 기획 프로젝트로, 공간과 입점 운영 조건은 아직 협의 단계입니다.',hero:'beauty',second:'beauty2',details:[['브랜드 체험','제품을 직접 사용하고 설명할 수 있는 경험을 검토합니다.'],['브랜드 참여','제품군과 중국 판매 가능 상태, 샘플, 공급 조건을 협의합니다.'],['매장과 온라인','체험을 온라인 콘텐츠로 연결하는 운영 방식도 검토합니다.']]},
 {slug:'live',num:'04',name:'라이브커머스',en:'LIVE COMMERCE',subtitle:'방송 전·중·후가 하나의 운영입니다',intro:'진행자와 방송 준비뿐 아니라 상품 링크, 재고, 주문 및 사후관리를 함께 검토합니다.',hero:'live',second:'live3',details:[['방송 준비','상품 링크, 판매자 계정, 진행자와 샘플을 확인합니다.'],['방송 운영','상품 시연, 방송 송출과 역할 분담을 조율합니다.'],['방송 이후','주문, 출고, 반품, 정산 자료를 기준으로 후속 운영을 논의합니다.']]},
 {slug:'creators',num:'05',name:'인플루언서 운영',en:'CREATOR OPERATIONS',subtitle:'맞는 크리에이터와 필요한 콘텐츠부터',intro:'타깃 고객, 제품 이야기, 촬영 범위와 콘텐츠 사용권을 구분해 협업합니다.',hero:'creator',second:'creator2',details:[['크리에이터 검토','콘텐츠 스타일과 브랜드 목표의 적합성을 먼저 살펴봅니다.'],['콘텐츠 제작','촬영·편집·게시 일정과 수정 범위를 협의합니다.'],['활용 권리','광고 재사용과 게시 국가, 이용 기간을 구분합니다.']]},
 {slug:'kpop',num:'06',name:'K-POP 문화사업',en:'K-POP & CULTURE',subtitle:'무대, 관객, 브랜드가 만나는 경험',intro:'K-POP 행사와 문화 프로그램의 기획·현장 운영 및 콘텐츠 기록을 연결합니다.',hero:'event',second:'event2',details:[['행사 기획','공연 구성, 모집, 심사, 리허설과 진행표를 조정합니다.'],['현장 운영','행사장, 무대, 관객 동선, 인력을 협의합니다.'],['브랜드 연계','체험, 협찬, 촬영·콘텐츠 사용 범위를 정리합니다.']]},
 {slug:'education',num:'07',name:'인플루언서 교육',en:'CREATOR EDUCATION',subtitle:'플랫폼을 배우고 직접 실행하는 교육',intro:'도우인 등 플랫폼 이해와 숏폼 기획, 촬영과 라이브 준비를 실습 중심으로 진행합니다.',hero:'education',second:'education2',details:[['예비 크리에이터','주제 발굴과 기본 촬영·편집·업로드 흐름을 익힙니다.'],['브랜드 실무자','제품 특징을 설명하는 콘텐츠 협업을 연습합니다.'],['기관 교육','참가자 수준과 교육 시간에 맞춰 강의·실습을 편성합니다.']]}
];
const cases=[
 {id:'kotra',title:'KOTRA 소비재 협력 현장',topic:'CHINA MARKET / FIELD RECORD',img:'china2',secondary:'china',text:'중국 현지 제품 상담과 파트너 협의에 참여한 실무 기록입니다. 실제 계약이나 수출 매출 확보를 의미하지 않습니다.',year:'2026'},
 {id:'kpop',title:'K-POP NEXT STAGE',topic:'SHANGHAI / LIVE EVENT',img:'event',secondary:'event3',text:'2026년 11월 상하이 문화행사에서 진행한 K-POP 프로그램과 현장 관련 기록입니다.',year:'2026'},
 {id:'creator',title:'중국 크리에이터 협업',topic:'BRAND & CONTENT',img:'creator',secondary:'live',text:'중국 현지 크리에이터 및 콘텐츠 협업 범위와 제품 표현 방식에 대한 기록입니다.',year:'2026'},
 {id:'training',title:'중국 플랫폼 실무 교육',topic:'LEARNING / TRAINING',img:'education',secondary:'education2',text:'중국 콘텐츠 플랫폼 운영과 실무 교육 프로그램의 현장 기록입니다.',year:'2026'}
];
function header(){
return '<header class="site-header"><a href="#/home" class="brand" aria-label="코어게이트글로벌 홈">COREGATE GLOBAL<span>KOREA · CHINA · COMMERCE</span></a><button class="mobile-toggle" type="button" aria-label="메뉴 열기" aria-expanded="false">☰</button><nav class="header-links" aria-label="사이트 메뉴">'+
'<a class="header-link" href="#/home" data-group="home">HOME</a>'+
'<div class="header-dropdown"><button type="button" class="header-link header-switch" aria-label="서비스 메뉴">SERVICE <span>⌄</span></button><div class="dropdown-panel"><a href="#/services">전체 서비스</a>'+services.map(x=>'<a href="#/service/'+x.slug+'">'+x.name+'</a>').join('')+'</div></div>'+
'<a class="header-link" href="#/reference" data-group="reference">REFERENCE</a>'+
'<a class="header-link" href="#/stories" data-group="stories">CLIENT STORY</a>'+
'<a class="header-link" href="#/about" data-group="about">ABOUT US</a>'+
'<a class="header-link" href="#/contact" data-group="contact">CONTACT US</a></nav></header>';
}
function footer(){return '<footer class="footer"><div class="footer-top"><div><div class="mark">COREGATE GLOBAL</div><p class="footer-note">Korea · China · Brand · Commerce</p><p class="email"><a href="mailto:zesia@coregateglobal.com">zesia@coregateglobal.com</a></p></div><div><p class="footer-note">본 페이지는 디자인 검수용 페이지입니다.<br>사업 조건과 수행 범위는 협의에 따라 확정합니다.</p></div></div><div class="footer-bottom"><span>© COREGATE GLOBAL. All rights reserved.</span><span><a href="#/home">HOME</a> &nbsp;·&nbsp; <a href="#/reference">REFERENCE</a> &nbsp;·&nbsp; <a href="#/contact">CONTACT</a></span></div></footer>'}
function homepage(){
const featured=services.slice(0,4);
return '<section class="hero">'+video+'<div class="hero-inner">'+eyebrow('COREGATE GLOBAL · KOREA × CHINA')+'<h1>브랜드의 다음 시장,<br>중국을 넘어 글로벌로.</h1><p>한국과 중국의 유통, 콘텐츠, 인플루언서, 문화사업을 하나의 실제 실행 과정으로 연결합니다.</p>'+link('OUR SERVICE','services')+'</div></section>'+
'<section class="section"><div class="container">'+block('OUR THINKING','브랜드마다 필요한<br>진출 방식은 다릅니다.','기업의 규모와 준비 상태, 시장에서 이루려는 목표부터 확인합니다.')+
'<div class="split-story"><div class="story-copy"><h3>어떤 시장에, 어떤 제품을,<br>어떻게 소개할까요?</h3><p style="margin-top:22px">같은 중국 진출이라도 제품에 따라 유통, 숏폼, 라이브커머스 또는 오프라인 체험이 출발점이 될 수 있습니다.</p>'+link('협업 방식 알아보기','services')+'</div><figure class="story-visual">'+pic('trade','중국 현지 비즈니스 상담 장면')+'</figure></div></div></section>'+
'<section class="feature-band"><div class="container">'+block('WHAT WE DO','준비부터 현장 운영까지.','서로 다른 분야의 실무를 각 프로젝트의 범위에 맞춰 연결합니다.')+'<div class="service-list">'+featured.map(s=>'<a class="service-row" href="#/service/'+s.slug+'"><span class="index">'+s.num+'</span><span class="service-title">'+s.name+'</span><span class="summary">'+s.intro+'</span><span class="round-arrow">↗</span></a>').join('')+'</div>'+link('전체 서비스 보기','services')+'</div></section>'+
'<section class="section"><div class="container">'+block('FIELD REFERENCE','말보다 현장 기록을<br>먼저 보여드립니다.','실제 수행 범위를 확인할 수 있는 사업과 프로젝트 기록입니다.')+'<div class="reference-grid">'+cases.slice(0,3).map(c=>'<a class="reference-item" href="#/reference/'+c.id+'"><div class="ref-photo">'+pic(c.img,c.title)+'</div><div class="ref-meta"><div>'+c.title+'<small>'+c.topic+'</small></div><span>↗</span></div></a>').join('')+'</div>'+link('전체 레퍼런스','reference')+'</div></section>'+
'<section class="section" style="background:#14242e;color:white"><div class="container"><div class="split-story"><div class="story-copy">'+eyebrow('WHY COREGATE GLOBAL')+'<h2 style="margin:16px 0 27px">새로운 시장의<br>실제 조건을 봅니다.</h2><p style="color:#cbd5d9">공급가와 물류, 채널 운영, 콘텐츠와 현장 실행까지 확인할 수 있는 업무 범위를 먼저 정리합니다.</p>'+link('회사 소개','about')+'</div><figure class="story-visual">'+pic('event','K-POP 현장 공연 사진')+'</figure></div></div></section>'+
'<section class="section"><div class="container">'+block('CONTACT US','중국 사업을 검토 중이신가요?','제품과 현재 준비 상황을 알려주시면 필요한 단계부터 함께 검토하겠습니다.')+link('사업 문의하기','contact')+'</div></section>';
}
function servicesPage(){
return title('SERVICE','브랜드에 필요한 실행을<br>함께 설계합니다.','제품·콘텐츠·유통·행사·교육을 각 사업의 상황에 맞춰 검토합니다.')+
'<section class="section" style="padding-top:0"><div class="container"><div class="service-list">'+services.map(s=>'<a class="service-row" href="#/service/'+s.slug+'"><span class="index">'+s.num+'</span><span class="service-title">'+s.name+'</span><span class="summary">'+s.subtitle+'</span><span class="round-arrow">↗</span></a>').join('')+'</div></div></section>'+
'<div class="large-image">'+pic('event','K-POP 무대 현장')+'</div><section class="section"><div class="container">'+block('HOW WE WORK','하나씩 확인하고,<br>가능한 곳부터 시작합니다.','결과를 보장하는 문구보다 실제 협의해야 할 업무와 조건을 명확히 합니다.')+link('사업 문의하기','contact')+'</div></section>';
}
function serviceDetail(key){
const s=services.find(x=>x.slug===key);if(!s)return servicesPage();
const isConcept=s.slug==='beauty';
const visual=s.slug==='kpop'?'event':s.hero;
return '<section class="service-hero"><div class="content">'+eyebrow(s.en)+'<h1>'+s.name+'</h1><p>'+s.subtitle+'</p><p style="margin-top:22px">'+s.intro+'</p>'+link('협업 문의','contact')+'</div><div class="media">'+pic(visual,s.name,isConcept?'contain':'')+'</div></section>'+
'<section class="section"><div class="container">'+block('WHAT WE CAN DISCUSS','무엇부터 이야기하면 좋을까요?','브랜드별 상황과 준비 정도를 기준으로 업무 범위를 협의합니다.')+'<div class="accordion">'+s.details.map((d,i)=>'<details '+(i===0?'open':'')+'><summary><span class="num">0'+(i+1)+'</span><strong>'+d[0]+'</strong><span class="plus">+</span></summary><div class="accordion-content"><p>'+d[1]+'</p>'+pic(i===0?s.second:s.hero,d[0],'contain')+'</div></details>').join('')+'</div></div></section>'+
'<section class="section" style="background:#f3f4f2"><div class="container"><div class="split-story"><div class="story-copy">'+eyebrow('ON SITE')+'<h2>설명보다<br>현장 중심으로.</h2><p>관련 사진과 영상은 검수 후 코어게이트글로벌의 실제 사업 자료로 순차적으로 교체할 수 있습니다. 현재 확인되지 않은 성과는 표시하지 않습니다.</p>'+link('현장 기록 확인','reference')+'</div><figure class="story-visual">'+pic(s.second,'관련 사업 참고 이미지','contain')+'</figure></div></div></section>'+
'<section class="section"><div class="container">'+block('NEXT STEP','상담은 여기에서<br>이어집니다.','회사·제품 정보와 원하는 업무 범위를 알려주세요.')+link('사업 문의하기','contact')+'</div></section>';
}
function referencePage(){
return title('REFERENCE','현장에서 확인한<br>업무의 기록.','사업별 프로젝트에서 맡은 업무 범위와 현장 자료를 확인하세요.')+
'<section class="section" style="padding-top:0"><div class="container"><div class="reference-grid">'+cases.map(c=>'<a href="#/reference/'+c.id+'" class="reference-item"><div class="ref-photo">'+pic(c.img,c.title)+'</div><div class="ref-meta"><div>'+c.title+'<small>'+c.topic+'</small></div><span>↗</span></div></a>').join('')+'</div></div></section>';
}
function referenceDetail(id){
const c=cases.find(x=>x.id===id);if(!c)return referencePage();
return title(c.topic,c.title,c.text)+
'<section class="section" style="padding-top:0"><div class="container"><div class="case-visual"><figure>'+pic(c.img,c.title)+'</figure><figure>'+pic(c.secondary,c.title+' 관련 사진','contain')+'</figure></div></div></section>'+
'<section class="feature-band"><div class="container"><div class="split-story"><div class="story-copy">'+eyebrow('PROJECT RECORD / '+c.year)+'<h2>실제 진행 범위와<br>확인 가능한 사실.</h2><p>'+c.text+'</p>'+link('다른 프로젝트 보기','reference')+'</div><div class="mini-stats" style="grid-template-columns:1fr;align-self:center"><div><strong>'+c.year+'</strong><span>PROJECT RECORD</span></div><div><strong>COREGATE GLOBAL</strong><span>사업 참여·협의 업무 기록</span></div></div></div></div></section>';
}
function storiesPage(){return title('CLIENT STORY','프로젝트가 남긴<br>현장의 이야기.','관계사 및 프로젝트 현장에서 협의한 내용과 시각 기록입니다.')+
'<section class="section" style="padding-top:0"><div class="container"><div class="story-grid">'+cases.map(c=>'<a class="story-card" href="#/story/'+c.id+'"><div class="cover">'+pic(c.img,c.title)+'</div><h3>'+c.title+'</h3><p>'+c.text+'</p><span class="under">READ STORY &nbsp; ↗</span></a>').join('')+'</div></div></section>'}
function storyDetail(id){const c=cases.find(x=>x.id===id);if(!c)return storiesPage();return title('CLIENT STORY',c.title,c.text)+'<div class="large-image">'+pic(c.img,c.title,'contain')+'</div><section class="section"><div class="container"><h2 class="editorial-quote">현장에서 확인할 수 있는 일부터,<br>다음 협업을 설계합니다.</h2><div class="ruler"></div><div class="split-story"><p>'+c.text+'</p>'+pic(c.secondary,c.title+' 관련 현장 사진','contain')+'</div>'+link('다른 현장 이야기','stories')+'</div></section>'}
function aboutPage(){return title('ABOUT US','한국과 중국 사이에서<br>실행을 연결합니다.','코어게이트글로벌은 한국 브랜드의 중국 사업과 콘텐츠·문화 프로젝트를 협의하고 실행하는 업무를 진행합니다.')+
'<div class="large-image">'+pic('china','중국 현지 프로젝트 업무 현장')+'</div>'+
'<section class="section"><div class="container">'+block('OUR PHILOSOPHY','기업마다 필요한<br>다음 단계는 다릅니다.','제품을 소개하는 일과 판매를 지속하는 일은 다릅니다. 실제 담당 범위와 파트너 역할을 구분하고 사업을 진행합니다.')+'<div class="split-story"><div class="story-copy"><h3>약속보다 실행 조건을<br>명확하게.</h3><p style="margin-top:25px">콘텐츠 제작, 현지 바이어 협의, K-POP 행사와 인플루언서 교육은 각각 다른 업무입니다. 회사와 협력사가 실제로 수행할 수 있는 일부터 논의합니다.</p></div><figure class="story-visual">'+pic('education','크리에이터 교육 현장')+'</figure></div></div></section>'+
'<section class="feature-band"><div class="container">'+block('OUR FOCUS','협력 분야','사업 자료 확인과 실행 범위 협의가 가능한 업무입니다.')+'<div class="about-timeline"><div class="line"><span class="year">01</span><div><strong>China Market & Distribution</strong><p>중국 진출, 유통·판매, 현지 협력 사업</p></div></div><div class="line"><span class="year">02</span><div><strong>Creator & Commerce</strong><p>크리에이터 운영, 숏폼 제작 협업, 라이브커머스</p></div></div><div class="line"><span class="year">03</span><div><strong>K-POP & Education</strong><p>한중 문화행사와 크리에이터 교육 프로그램</p></div></div></div></div></section>'+
'<section class="section"><div class="container">'+block('WORK WITH US','중국 사업을 함께<br>논의해 보시겠습니까?','구체적인 제품 자료와 협업 목적을 공유해 주세요.')+link('사업 문의','contact')+'</div></section>';
}
function contactPage(){return '<section class="contact-hero"><div class="container">'+eyebrow('CONTACT US')+'<h1>새로운 시장의<br>첫 대화를 시작합니다.</h1><p>사업 내용과 필요한 협력 범위를 보내주세요.<br>답변과 실행 가능 범위는 개별적으로 검토합니다.</p><a href="mailto:zesia@coregateglobal.com">zesia@coregateglobal.com ↗</a></div></section>'+
'<section class="section"><div class="container contact-form"><div>'+eyebrow('BUSINESS INQUIRY')+'<h2 style="margin-top:15px">협업 문의</h2><p style="margin-top:20px">아래 양식은 이메일 프로그램에 문의 초안을 생성합니다. 자동 접수 기능은 아닙니다.</p></div><form id="refContact"><div><label for="coName">회사 / 브랜드명 *</label><input required id="coName" name="company" placeholder="회사 또는 브랜드명"></div><div><label for="person">담당자명 *</label><input required id="person" name="person" placeholder="성함"></div><div><label for="replyEmail">이메일 *</label><input required type="email" id="replyEmail" name="email" placeholder="name@company.com"></div><div><label for="topic">문의 내용 *</label><textarea required minlength="10" id="topic" name="message" placeholder="제품, 희망 시장, 협업 목적을 알려주세요."></textarea></div><button class="form-btn" type="submit">문의 이메일 작성하기 <span>↗</span></button><small>작성 버튼을 누르면 메일 프로그램이 열립니다. 실제 접수는 메일을 전송한 뒤 완료됩니다.</small></form></div></section>';
}
function render(){
const route=(location.hash||'#/home').replace(/^#\/?/,'').split('/');
const section=route[0]||'home',id=route[1]||'';
let body=section==='home'?homepage():section==='services'?servicesPage():section==='service'?serviceDetail(id):section==='reference'?(id?referenceDetail(id):referencePage()):section==='stories'?storiesPage():section==='story'?storyDetail(id):section==='about'?aboutPage():section==='contact'?contactPage():homepage();
document.querySelector('#page-main').innerHTML=body;
document.querySelectorAll('.header-link').forEach(x=>x.classList.toggle('active',x.dataset.group===section));
document.querySelector('.header-links').classList.remove('open');document.querySelector('.mobile-toggle').setAttribute('aria-expanded','false');
document.title='COREGATE GLOBAL | '+(section==='home'?'Korea × China':section.toUpperCase());
window.scrollTo({top:0,behavior:'instant'});
const f=document.querySelector('#refContact');if(f)f.addEventListener('submit',e=>{e.preventDefault();if(!f.checkValidity()){f.reportValidity();return;}const z=new FormData(f);const subject='[코어게이트글로벌 협업 문의] '+z.get('company');const msg='회사/브랜드: '+z.get('company')+'\n담당자: '+z.get('person')+'\n이메일: '+z.get('email')+'\n\n문의 내용:\n'+z.get('message');location.href='mailto:zesia@coregateglobal.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(msg);});
}
document.querySelector('#site-header').innerHTML=header();document.querySelector('#site-footer').innerHTML=footer();
document.querySelector('.mobile-toggle').addEventListener('click',()=>{const nav=document.querySelector('.header-links');nav.classList.toggle('open');document.querySelector('.mobile-toggle').setAttribute('aria-expanded',String(nav.classList.contains('open')))});
window.addEventListener('hashchange',render);render();
})();