(()=>{
"use strict";
const BASE="/assets/";
const skyline="/preview/motion-reference-2026/ai-shanghai-skyline-1672.webp";
const a={seoul:"media/hero-crossborder.webp",shanghai:"media/kotra-chengdu-field.webp",qingdao:"media/kotra-chengdu-delegation.webp",hangzhou:"media/china-commerce-field.webp",brand:"media/marinavi-product.webp",model:"media/marinavi-model.webp",shop:"media/beauty-tide-store-plan.webp",studio:"media/beauty-tide-studio-plan.webp",live:"media/china-live-host.webp",sale:"media/china-live-product-selection.webp",creator:"media/china-influencer-partners.webp",creator2:"media/china-influencer-studio.webp",education:"media/creator-education-lecture.webp",education2:"media/creator-education-classroom.webp",education3:"media/creator-education-auditorium.webp",stage:"cg-img/hero-stage.webp",performance:"cg-img/performance-girls.webp",audience:"cg-img/audience-night.webp",place:"media/jiuguang-facade.webp",chinaMarketAerial:"media/jiuguang-aerial.webp",commerce:"media/beauty-o2o-concept.webp",people:"media/china-influencer-campaign.webp",network:"media/association-network.webp",logistics:"media/b2b-logistics.webp",eventvideo:"cg-video/event-highlight-01-1080p.mp4"};
const photo=(key,alt="",cls="")=>'<img class="'+cls+'" src="'+BASE+a[key]+'" alt="'+alt+'" loading="lazy">';
const assetImage=(key,alt)=>photo(key,alt);
const vids=(key,poster)=>'<video autoplay muted loop playsinline preload="metadata" poster="'+BASE+a[poster]+'"><source src="'+BASE+a[key]+'" type="video/mp4"></video>';
const btn=(title,route,cls="action")=>'<a class="'+cls+'" href="#/'+route+'">'+title+'</a>';
const id=(key)=>document.getElementById(key);
const routeLink=(x)=>'#/'+x;
const references=[
{key:"shanghai-event",kind:"culture",title:"K-POP NEXT STAGE · SHANGHAI",small:"CULTURE / LIVE",img:"stage",alt:"상하이 K-POP 행사 실제 무대",second:"performance",body:"상하이 문화행사에서 K-POP 참가 프로그램, 무대 관련 운영, 브랜드 협찬 업무에 참여한 사례를 사진과 함께 기록했습니다."},
{key:"china-market",kind:"trade",title:"한중 소비재 협력 현장",small:"DISTRIBUTION / CHINA",img:"qingdao",alt:"중국 현지 소비재 상담",second:"logistics",body:"중국 현지 소비재 시장 협의와 후속 유통 검토 과정에서 참여한 업무 범위를 소개합니다. 계약·매출 성과는 별도로 확인해야 합니다."},
{key:"creator",kind:"creator",title:"중국 크리에이터 협업",small:"CONTENT / CREATOR · LIVE",img:"creator",alt:"중국 크리에이터 관련 현장",second:"live",body:"중국 크리에이터와 숏폼·라이브커머스 콘텐츠 기획, 제품 소개 방식, 현지 플랫폼 운영 및 방송 전후 업무를 함께 검토합니다."},
{key:"education",kind:"education",title:"중국 플랫폼 실무 교육",small:"EDUCATION / TRAINING",img:"education",alt:"중국 플랫폼 교육 현장",second:"education3",body:"중국 플랫폼 운영과 콘텐츠 제작을 이해하도록 돕는 실무 교육 프로그램 관련 기록입니다."},
{key:"beauty",kind:"beauty",title:"상하이 K뷰티 체험매장",small:"BEAUTY / PLANNING",img:"shop",alt:"상하이 K뷰티 체험매장 기획",second:"brand",body:"한국 화장품을 직접 체험할 수 있는 공간과 온·오프라인 판매 연결을 기획하는 프로젝트입니다."},
{key:"partners",kind:"partner",title:"협력업체 소개",small:"K-POP / BUSINESS PARTNERS",img:"brand",alt:"K-POP NEXT STAGE 협력업체 로고 모음",second:"stage",body:"2026 상하이 K-POP NEXT STAGE 행사 자료를 바탕으로 운영·교육·브랜드 협력에 참여한 업체들을 소개합니다."}
];
const cityList=[["SEOUL","브랜드·수출 기획","seoul"],["SHANGHAI","현지 유통·커머스","commerce"],["QINGDAO · LINYI","바이어·물류 협력","logistics"]];
const cityProfiles={
"SEOUL":{category:"KOREA / BRAND STRATEGY",heading:"브랜드 기획에서 중국 진출 준비까지",lead:"한국 브랜드의 제품 경쟁력과 수출 준비 상태를 점검하고, 중국 시장에 맞는 사업 추진 순서를 설계합니다.",work:["브랜드·제품 포지셔닝과 타깃 소비자 검토","공급가격·MOQ·수출 자료 등 거래 준비사항 정리","바이어 제안서와 현지 콘텐츠·판매 전략 협의"],href:"/business/market-entry/index.html",cta:"시장 진출 업무 보기"},
"SHANGHAI":{category:"CHINA / MARKET & COMMERCE",heading:"중국 유통과 콘텐츠를 판매 검증으로 연결",lead:"상하이의 현지 소비자 접점과 판매 채널을 검토하고, 도우인·샤오홍슈 숏폼부터 오프라인 체험까지 실행 방향을 협의합니다.",work:["현지 유통사·판매 채널별 거래 조건 검토","크리에이터 협업·숏폼·라이브커머스 운영 기획","체험형 매장과 온라인 판매 연계 가능성 검토"],href:"/business/distribution/index.html",cta:"현지 유통·판매 업무 보기"},
"QINGDAO · LINYI":{category:"SHANDONG / TRADE & LOGISTICS",heading:"칭다오 바이어 협력, 린이시 유통·물류 연계",lead:"산둥성 칭다오의 무역·바이어 상담과 린이시의 유통·물류 연계 가능성을 함께 검토하여, 상품 이동과 거래 조건을 실무적으로 정리합니다.",work:["칭다오 바이어 상담과 수출입 거래 조건 협의","린이시 유통·보관·운송 연계 가능성 검토","상품별 출고·통관·운송·정산 책임과 비용 구조 확인"],href:"/business/distribution/index.html",cta:"유통·물류 협력 업무 보기"}
};

cityProfiles.HEFEI={
category:"ANHUI / LAN NING QING OFFICE",
heading:"안후이성 허페이 현지 콘텐츠·커머스 운영 협력",
lead:"Anhui Lanningqing Culture Media Co., Ltd.(안휘 란닝칭 문화미디어 유한회사)의 허페이 사무실을 기반으로 중국 플랫폼 콘텐츠 제작과 커머스 운영 관련 실무를 협의합니다.",
work:["중국 현지 숏폼·크리에이터 콘텐츠 운영 협의","브랜드 제품 선정과 플랫폼별 콘텐츠 활용 범위 검토","현지 파트너와 커머스 운영 및 업무 분담 조율"],

href:"/business/creators/index.html",
cta:"크리에이터·콘텐츠 협력 업무 보기"
};
const cityMarkup=key=>key==="QINGDAO · LINYI"?"QINGDAO<small>+ LINYI</small>":key;
const features=[
{title:"중국 시장 진출을<br>준비하고 계신가요?",subtitle:"시장 진입 전략",copy:"브랜드와 제품의 중국 판매 준비 상태를 확인하고, 적절한 실행 방식을 검토합니다.",icon:"⌂",path:"market"},
{title:"판매할 채널이<br>필요하신가요?",subtitle:"유통·판매 협력",copy:"가격·MOQ·물류·반품·정산 조건을 확인해 실제 거래에 필요한 업무를 정리합니다.",icon:"▣",path:"distribution"},
{title:"크리에이터 콘텐츠가<br>필요하신가요?",subtitle:"콘텐츠·라이브커머스",copy:"제품 설명과 제작·게시·활용 범위를 정하고 현지 협력을 검토합니다.",icon:"♧",path:"creator"},
{title:"문화행사와 교육을<br>기획하고 계신가요?",subtitle:"K-POP·교육",copy:"프로그램 구성과 현장 진행, 실무 교육의 협업 범위를 검토합니다.",icon:"◎",path:"culture"}
];
function head(){
return '<header class="topbar"><a class="identity" href="#/home" aria-label="코어게이트글로벌 홈"><span class="monogram brand-symbol" aria-hidden="true"><img src="/assets/media/coregate-global-logo-horizontal.png" alt="" width="465" height="106" decoding="async"></span><span>coregate global</span></a><button id="menuMobile" class="menu-mobile" aria-label="메뉴 열기" type="button" aria-expanded="false">☰</button><nav id="siteNav" class="site-nav" aria-label="주요 페이지"><a data-nav="home" href="#/home">HOME</a><a href="#/reference" data-nav="reference">Reference</a><a href="#/team" data-nav="team">Team</a><a href="#/newsletter" data-nav="newsletter">Newsletter</a></nav></header>';
}
function foot(){
return '<footer class="footer"><div class="bigcontainer grid"><div><b>COREGATE GLOBAL</b><p>한국과 중국의 유통·브랜드·콘텐츠·문화 사업을 연결합니다.</p></div><div><b>CONTACT</b><p><a href="mailto:zesia@coregateglobal.com">zesia@coregateglobal.com</a></p><p>BUSINESS INQUIRY · KOREA × CHINA</p></div><div class="footer-office"><b>OFFICE</b><p><strong>SEOUL</strong><br>서울특별시 강남구 테헤란로 152 강남파이낸스센터41층</p><p><strong>SHANGHAI</strong><br>Level 29, Tower A, THREE ITC, No. 183 Hongqiao Road, Xuhui, Shanghai 200030, China</p><p><strong>HEFEI · ANHUI</strong><br>Room B921, Tower B, Weilan Business Port, Zhengwu District, Shushan District, Hefei, Anhui, China</p><div style="margin-top:16px"><b>QUICK LINKS</b></div><p><a href="#/reference">Reference</a> &nbsp; <a href="#/team">Team</a></p><p><a href="#/newsletter">Newsletter</a> &nbsp; <a href="#/about">About</a> &nbsp; <a href="#/contact">Contact</a></p></div></div><div class="bigcontainer end">© 2026 COREGATE GLOBAL · All rights reserved. &nbsp;|&nbsp; <a href="/privacy.html">개인정보처리방침</a> &nbsp;|&nbsp; <a href="/terms.html">이용약관</a> &nbsp;|&nbsp; <a href="/business/market-entry/index.html">중국 시장 진출 안내</a></div></footer>';
}
function mockphone(i,label,screen){return '<div class="mockphone"><div class="mockhead">'+label+'</div>'+photo(screen,label)+'<div class="mockcopy">'+["상품·채널 확인","콘텐츠 운영","방송·판매"][i]+'<small>COREGATE GLOBAL / 실행 흐름</small></div></div>'}
function phoneStack(type="commerce"){
const arr=type==="live" ? [["LIVE","live"],["STREAM","sale"],["CREATOR","creator"]] : [["DOUYIN","creator"],["ONLINE STORE","commerce"],["BRAND","brand"]];
return '<div class="phone-stack" aria-label="플랫폼 운영을 설명하는 스마트폰 모형">'+arr.map((p,i)=>mockphone(i,p[0],p[1])).join('')+'<span class="badge-float a">抖音</span><span class="badge-float b">小红书</span><span class="badge-float c">LIVE</span></div>';
}
function pullPanel(idx,label,title,description,visual){
return '<section class="pull-panel" data-pull="'+idx+'"><div class="panel-text fade-rise"><span class="smallcap">'+label+'</span><h2 style="margin-top:20px">'+title+'</h2><p>'+description+'</p>'+btn("자세히 보기","service/"+["market","distribution","live"][idx])+'</div><div class="panel-visual fade-rise">'+visual+'</div></section>';
}
function home(){
const routePath="M30 146 C94 151 118 52 183 91 S291 214 341 141 S445 41 492 123 S609 206 652 116 S706 90 738 125";
const road='<svg class="road-curve" viewBox="0 0 760 260" aria-label="시장 조사에서 진입 전략, 공급가격 검토, 채널 운영까지 연결되는 네 단계 로드맵"><defs>'+
'<linearGradient id="routeLine" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#2f809d"/><stop offset="35%" stop-color="#0f6d8f"/><stop offset="64%" stop-color="#66cbda"/><stop offset="82%" stop-color="#ceac79"/><stop offset="100%" stop-color="#238aa8"/></linearGradient>'+
'<filter id="routeBlur" x="-30%" y="-60%" width="160%" height="220%"><feGaussianBlur stdDeviation="4"/></filter></defs>'+
'<path class="route-shadow" d="'+routePath+'"/><path class="route-glow" d="'+routePath+'"/><path class="route-core" d="'+routePath+'"/><path class="route-dash" id="roadCurve" d="'+routePath+'"/>'+
[[30,146],[183,91],[341,141],[492,123],[652,116],[738,125]].map((point,i)=>'<g class="route-node"><circle class="route-point-halo" cx="'+point[0]+'" cy="'+point[1]+'" r="'+(i===0||i===5?17:15)+'"/><circle class="route-point-outer" cx="'+point[0]+'" cy="'+point[1]+'" r="8.5"/><circle class="route-point-center" cx="'+point[0]+'" cy="'+point[1]+'" r="4.1"/></g>').join('')+
'<circle class="route-spark" cx="88" cy="126" r="2.2"/><circle class="route-spark" cx="396" cy="99" r="2.1"/><circle class="route-spark" cx="584" cy="162" r="2.2"/></svg>';
const step=(no,title,english)=>'<span class="route-index">'+no+'</span><span><strong class="route-name">'+title+'</strong><small>'+english+'</small></span>';
const hero='<section class="hero-road"><img class="skyline" src="'+skyline+'" alt="AI로 디자인한 상하이 와이탄·푸둥 스카이라인 원본 고해상도 이미지" fetchpriority="high" decoding="async" onerror="this.src=\'/assets/media/china-commerce-field.webp\'"><div class="road-title fade-rise"><h1><b>중국 진출 로드맵,</b><br>브랜드에 맞는 단계로 쉽고 명확하게</h1><p class="hash">#브랜드전략 &nbsp; #중국유통 &nbsp; #도우인 &nbsp; #라이브커머스 &nbsp; #수출</p></div>'+road+
'<span class="curve-label one">'+step('01','시장 조사','MARKET INSIGHT')+'</span>'+
'<span class="curve-label two">'+step('02','진입 전략','ENTRY STRATEGY')+'</span>'+
'<span class="curve-label three">'+step('03','공급가격 검토','PRICING REVIEW')+'</span>'+
'<span class="curve-label four">'+step('04','채널·운영','CHANNEL SETUP')+'</span>'+
'<span class="scroll-cue">SCROLL TO EXPLORE</span></section>';
const cities='<section class="city-section"><div class="bigcontainer"><div class="fade-rise"><span class="smallcap">COREGATE NETWORK</span><h2>한국에서 중국까지,<br>각 도시의 역할을 연결합니다.</h2><p class="desc">제품·브랜드 기획, 중국 유통, 바이어 발굴과 현지 콘텐츠 운영은 서로 다른 역할이 필요합니다.</p></div><div class="city-circles">'+cityList.map(c=>'<button class="city" type="button" data-city="'+c[0]+'" aria-label="'+c[0]+' / '+c[1]+' 상세 업무 보기">'+photo(c[2],c[0]+" 분야 이미지")+'<strong>'+cityMarkup(c[0])+'</strong><span>'+c[1]+'</span></button>').join('')+'</div><p class="city-note">중국 사업은 제품 준비 수준과 각 지역의 역할을 확인하며 단계적으로 검토합니다.<br><em>프로젝트별 협력 조건은 개별적으로 협의합니다.</em></p></div></section>';
const roadmap='<section class="roadmap bigcontainer"><div class="fade-rise"><span class="smallcap">KOREA × CHINA STRATEGY</span><h2>사업에 맞는<br><span class="inline-highlight">진출 동선부터 설계합니다.</span></h2><p>시장 분석부터 첫 테스트, 제품 링크, 콘텐츠와 판매 운영까지. 필요한 업무를 구분해 준비합니다.</p>'+btn("시장 진출 상담","service/market")+'</div>'+
'<div class="road-art fade-rise" aria-label="K-BRAND ROAD TO CHINA, 브랜드 진단부터 현지 채널 운영까지 네 단계">'+
'<div class="brand-art-head"><span class="brand-art-kicker">COREGATE / CROSS-BORDER STRATEGY</span><span class="brand-art-mark" aria-hidden="true"><i></i><b></b></span></div>'+
'<strong class="brand-art-title">K-BRAND<span>ROAD TO CHINA</span></strong>'+
'<p class="brand-art-sub">브랜드의 가능성을 중국 시장의 실행 전략으로 연결합니다.</p>'+
'<div class="brand-art-route" aria-hidden="true"><span>KOREA</span><i></i><span>CHINA</span></div>'+
'<div class="brand-art-steps" role="list">'+[
['01','브랜드 진단','BRAND REVIEW'],
['02','시장 검토','MARKET INSIGHT'],
['03','진입 전략','ENTRY DESIGN'],
['04','채널 운영','LOCAL EXECUTION']
].map(s=>'<div class="brand-stage" role="listitem"><span class="brand-stage-dot">'+s[0]+'</span><strong>'+s[1]+'</strong><small>'+s[2]+'</small></div>').join('')+'</div>'+
'<div class="brand-art-foot">MARKET INTELLIGENCE <span>•</span> DISTRIBUTION <span>•</span> COMMERCE</div></div></section>';
const panels='<div class="stack">'+pullPanel(0,"ONE STOP / MARKET ENTRY","중국 시장 진출 준비,<br>단계별로 함께 검토합니다.","제품 특징과 중국 판매 관련 요건을 확인하고 협의 가능한 바이어와 채널부터 검토합니다.",phoneStack())+
pullPanel(1,"SHOP IN SHOP / DISTRIBUTION","중국 판매 채널은<br>상품에 따라 다릅니다.","현지 유통, 체험형 매장, 온라인 판매에 필요한 거래 조건과 운영 구조를 협의합니다.",'<img class="standalone" src="'+BASE+a.shop+'" alt="상하이 매장 기획 시안">')+
pullPanel(2,"CONTENT / LIVE COMMERCE","콘텐츠가 판매로 연결되도록<br>방송 전후 운영까지.","라이브커머스 진행·상품 소개와 주문·정산까지 협의해야 하는 업무를 구분합니다.",phoneStack("live"))+'</div>';
const benefits='<section class="offer-section"><div class="bigcontainer"><div class="offer-header fade-rise"><h2>추가적으로 <span class="inline-highlight">필요한 서비스</span>가 있으신가요?</h2><p>제품과 준비 상황을 알려주시면 가능한 실행 방식부터 검토합니다.</p></div><div class="offer-grid">'+features.map(f=>'<button class="offer-card fade-rise" type="button" data-service="'+f.path+'"><div class="icon">'+f.icon+'</div><h3>'+f.title+'</h3><em>'+f.subtitle+'</em><p>'+f.copy+'</p></button>').join('')+'</div><div class="center">'+btn("협업 문의하기","contact")+'</div></div></section>';
const platform='<section class="platforms bigcontainer"><div class="platforms-grid"><div class="fade-rise"><div class="brandlogos">'+["DOUYIN","XIAOHONGSHU","TIKTOK","K-COMMERCE","K-POP","MCN","B2B","BRAND","LIVE","EDUCATION","SHANGHAI","GLOBAL","STORE","SOCIAL","CREATOR","EXPORT"].map(t=>'<span>'+t+'</span>').join('')+'</div></div><div class="fade-rise"><span class="smallcap">BRAND · CONTENT · COMMERCE</span><h2>브랜드, 크리에이터, 유통과<br>현지 운영을 연결합니다.</h2><p>제품을 알리는 콘텐츠와 실제 판매 업무가 함께 진행되도록 검토합니다. 모든 채널이 동일하게 가능한 것은 아닙니다.</p>'+btn("수행 프로젝트 보기","reference")+'</div></div></section>';
return hero+cities+roadmap+panels+benefits+platform+'<section class="section-pad bigcontainer"><div class="platforms-grid"><div class="fade-rise"><img src="'+BASE+a.education+'" alt="실무 교육 강의 현장" style="width:100%;height:490px;object-fit:contain"></div><div class="fade-rise"><span class="smallcap">PRACTICAL TRAINING</span><h2 class="h2" style="margin:18px 0">도우인·숏폼 실무를<br>실제로 연습하는 교육</h2><p class="copy">교육 대상과 시간에 맞춰 강의, 제작 실습, 피드백을 구성합니다.</p>'+btn("교육 안내","service/education")+'</div></div></section>';
}
function refCard(r){
 if(r.key==="partners")return '<button class="ref-tile partners-ref-tile" type="button" data-ref="partners">'+
 '<figure class="verified-logo-preview"><div class="verified-logo-preview-grid">'+
 actualBrandPartnerLogos.slice(0,12).map(actualPartnerLogoCard).join("")+'</div></figure>'+
 '<h3>'+r.title+'</h3><p>'+r.small+'</p></button>';
 return '<button class="ref-tile" type="button" data-ref="'+r.key+'"><figure>'+photo(r.img,r.alt,r.key==="beauty"?"contain":"")+'</figure><h3>'+r.title+'</h3><p>'+r.small+'</p></button>';
}
function reference(){return '<div class="reference-hero bigcontainer"><h1>REFERENCE</h1><p class="ref-sub">코어게이트글로벌이 진행하거나 준비 중인 프로젝트 기록입니다.</p><div class="filterbar"><button type="button" class="sel" data-filter="all">ALL</button><button type="button" data-filter="culture">CULTURE</button><button type="button" data-filter="trade">DISTRIBUTION</button><button type="button" data-filter="creator">CREATOR</button><button type="button" data-filter="education">EDUCATION</button><button type="button" data-filter="beauty">BEAUTY</button><button type="button" data-filter="partner">PARTNERS</button></div></div><div class="bigcontainer" style="padding-bottom:120px"><div class="ref-grid" id="referenceGrid">'+references.map(refCard).join('')+'</div></div>'}
function referenceDetail(key){if(key==="shanghai-event")return eventReferenceDetail();if(key==="creator")return creatorReferenceDetail();if(key==="partners")return partnersReferenceDetail();const r=references.find(x=>x.key===key);if(!r)return reference();return '<div class="ref-detail bigcontainer"><a href="#/reference" class="smallcap dark">← REFERENCE</a><p class="smallcap" style="margin-top:65px">'+r.small+'</p><h2 style="font-size:clamp(28px,3.7vw,56px);margin-top:17px">'+r.title+'</h2><p style="color:#65757b;max-width:730px;margin:20px 0 55px">'+r.body+'</p><div class="grid"><div>'+photo(r.img,r.alt,r.key==="beauty"?"contain":"")+'</div><div>'+photo(r.second,r.title+" 관련 이미지","contain")+'</div></div><a class="back" href="#/reference">← 목록으로 돌아가기</a></div>'}


/* Company spellings and participation areas are from the shared event program.
   Official logo image is used where a recognizable official source is available.
   Other marks are crisp typographic nameplates, not redrawn trademark artwork. */
/* Exact brand artwork from uploaded K-POP photozone and company introduction PDF. */

/* Source-verified logos: only user ZIP photowall images and company-introduction images.
 * Duplicate Shanghai Korean Chamber of Commerce mark (event id 05) was omitted.
 * Government/public institutions are NOT conflated with chambers and schools. */
const actualEventLogos=[{"id":"01","name":"1.png","dark":false},{"id":"02","name":"10.png","dark":false},{"id":"03","name":"11.png","dark":false},{"id":"04","name":"17.png","dark":false},{"id":"05","name":"18.png","dark":false},{"id":"06","name":"2.png","dark":false},{"id":"07","name":"21.png","dark":false},{"id":"08","name":"22_1.png","dark":false},{"id":"09","name":"23.png","dark":false},{"id":"10","name":"24.png","dark":false},{"id":"11","name":"25.png","dark":false},{"id":"12","name":"3.png","dark":false},{"id":"13","name":"30.png","dark":false},{"id":"14","name":"34.png","dark":false},{"id":"15","name":"4.png","dark":false},{"id":"16","name":"5.png","dark":false},{"id":"17","name":"6.png","dark":false},{"id":"18","name":"7.png","dark":false},{"id":"19","name":"8.png","dark":false},{"id":"20","name":"9.png","dark":false},{"id":"21","name":"COQ DE DOSAN_심볼_흰색_투명.png","dark":true},{"id":"22","name":"FIXUP_로고_투명.png","dark":false},{"id":"23","name":"G-beauty_로고_가로_투명.png","dark":false},{"id":"24","name":"KakaoTalk_20261111_050601335.png","dark":true},{"id":"25","name":"KIMChi.png","dark":false},{"id":"26","name":"Kpop.png","dark":false},{"id":"27","name":"MARINAVI.png","dark":false},{"id":"28","name":"TONEs_CLINIC뺀_투명.png","dark":false},{"id":"29","name":"黑色.png","dark":false}];
const actualCompanyLogos=[{"id":"117","name":"JMsolution","dark":false},{"id":"118","name":"KUNDAL","dark":false},{"id":"119","name":"V&A BEAUTY","dark":false},{"id":"121","name":"J MEDICAL Inter","dark":false},{"id":"122","name":"KBIOS","dark":false},{"id":"123","name":"Biostar Nature Cell","dark":false},{"id":"124","name":"HELIOD","dark":false},{"id":"125","name":"miel","dark":false},{"id":"126","name":"OSSION","dark":false},{"id":"127","name":"Sansim","dark":false},{"id":"128","name":"Coreana","dark":false},{"id":"129","name":"KOTRA 무역투자24","dark":false},{"id":"130","name":"KOSME","dark":false},{"id":"131","name":"AHC","dark":false},{"id":"132","name":"MEDIHEAL","dark":false},{"id":"133","name":"APRILSKIN","dark":false},{"id":"134","name":"SK-II","dark":false},{"id":"135","name":"THE WHOO","dark":false},{"id":"136","name":"Sulwhasoo","dark":false}];
const actualInstitutionNames={"12":"주상하이 대한민국 총영사관","13":"KSAS (기관명 확인 필요)","15":"주상하이 한국문화원","16":"상해한국학교","17":"한국보건산업진흥원","18":"한국농수산식품유통공사(aT)","20":"경상남도","129":"KOTRA","130":"중소벤처기업진흥공단(KOSME)","01":"상하이한국상회(한국인회)","03":"한국무역협회(KITA) 상하이","04":"상해화동한인여성경제인회","05":"상하이한국상회(한국인회) - 중복","06":"재외동포청","07":"상해 화동 한국 IT 기업협의회","08":"충청남도","09":"대구광역시"};
const actualBrandPartnerLogos=[{"id":"02","name":"10.png","dark":false,"source":"event"},{"id":"10","name":"24.png","dark":false,"source":"event"},{"id":"11","name":"25.png","dark":false,"source":"event"},{"id":"14","name":"34.png","dark":false,"source":"event"},{"id":"19","name":"8.png","dark":false,"source":"event"},{"id":"21","name":"COQ DE DOSAN_심볼_흰색_투명.png","dark":true,"source":"event"},{"id":"22","name":"FIXUP_로고_투명.png","dark":false,"source":"event"},{"id":"23","name":"G-beauty_로고_가로_투명.png","dark":false,"source":"event"},{"id":"24","name":"KakaoTalk_20261111_050601335.png","dark":true,"source":"event"},{"id":"25","name":"KIMChi.png","dark":false,"source":"event"},{"id":"27","name":"MARINAVI.png","dark":false,"source":"event"},{"id":"28","name":"TONEs_CLINIC뺀_투명.png","dark":false,"source":"event"},{"id":"29","name":"黑色.png","dark":false,"source":"event"},{"id":"117","name":"JMsolution","dark":false,"source":"company"},{"id":"118","name":"KUNDAL","dark":false,"source":"company"},{"id":"119","name":"V&A BEAUTY","dark":false,"source":"company"},{"id":"121","name":"J MEDICAL Inter","dark":false,"source":"company"},{"id":"122","name":"KBIOS","dark":false,"source":"company"},{"id":"123","name":"Biostar Nature Cell","dark":false,"source":"company"},{"id":"124","name":"HELIOD","dark":false,"source":"company"},{"id":"125","name":"miel","dark":false,"source":"company"},{"id":"126","name":"OSSION","dark":false,"source":"company"},{"id":"127","name":"Sansim","dark":false,"source":"company"},{"id":"128","name":"Coreana","dark":false,"source":"company"},{"id":"131","name":"AHC","dark":false,"source":"company"},{"id":"132","name":"MEDIHEAL","dark":false,"source":"company"},{"id":"133","name":"APRILSKIN","dark":false,"source":"company"},{"id":"134","name":"SK-II","dark":false,"source":"company"},{"id":"135","name":"THE WHOO","dark":false,"source":"company"},{"id":"136","name":"Sulwhasoo","dark":false,"source":"company"}];
const actualGovernmentLogos=[{"id":"06","name":"재외동포청","dark":false,"source":"event"},{"id":"08","name":"충청남도","dark":false,"source":"event"},{"id":"09","name":"대구광역시","dark":false,"source":"event"},{"id":"12","name":"주상하이 대한민국 총영사관","dark":false,"source":"event"},{"id":"15","name":"주상하이 한국문화원","dark":false,"source":"event"},{"id":"17","name":"한국보건산업진흥원","dark":false,"source":"event"},{"id":"18","name":"한국농수산식품유통공사(aT)","dark":false,"source":"event"},{"id":"20","name":"경상남도","dark":false,"source":"event"},{"id":"129","name":"KOTRA","dark":false,"source":"company"},{"id":"130","name":"중소벤처기업진흥공단(KOSME)","dark":false,"source":"company"}];
const actualAssociationLogos=[{"id":"01","name":"상하이한국상회(한국인회)","dark":false,"source":"event"},{"id":"03","name":"한국무역협회(KITA) 상하이","dark":false,"source":"event"},{"id":"04","name":"상해화동한인여성경제인회","dark":false,"source":"event"},{"id":"07","name":"상해 화동 한국 IT 기업협의회","dark":false,"source":"event"},{"id":"13","name":"KSAS (기관명 확인 필요)","dark":false,"source":"event"},{"id":"16","name":"상해한국학교","dark":false,"source":"event"}];
/* Selected low-contrast company logos are purposefully shown as clean
 * black type on white, per website owner request (not as official CI). */
const cleanBlackWordmarks={
"119":"V&A BEAUTY",
"121":"J MEDICAL Inter",
"126":"OSSION",
"127":"Sansim",
"128":"Coreana",
"132":"MEDIHEAL"
};
function actualPartnerLogoCard(item){
 const label=actualInstitutionNames[item.id] || item.name.replace(/\\.png$/i,"").replace(/_/g," ");
 // BANILA CO's original source has large internal white margins, making the
 // readable lettering much smaller than neighboring logos. Use a crisp wordmark
 // with the same existing visible name/subline, without introducing a new brand.
 if(item.source==="event" && item.id==="29")return '<div class="verified-logo-card verified-black-wordmark-card verified-banila-card" role="listitem" aria-label="BANILA CO">'+
 '<span class="verified-banila-wordmark"><strong>BANILA CO</strong><small>芭 妮 兰</small></span></div>';
 const clean=item.source==="company" ? cleanBlackWordmarks[item.id] : null;
 if(clean)return '<div class="verified-logo-card verified-black-wordmark-card" role="listitem" aria-label="'+clean+'">'+
 '<span class="verified-black-wordmark verified-black-'+item.id+'" role="img" aria-label="'+clean+'">'+clean+'</span></div>';
 return '<div class="verified-logo-card'+(item.dark?' verified-logo-dark':'')+'" role="listitem" aria-label="'+label+'">'+
 '<span class="verified-logo-visual real-logo-'+item.source+'-'+item.id+'" role="img" aria-label="'+label+' 로고"></span></div>';
}
function partnersReferenceDetail(){
 return '<main class="verified-partners-page">'+
 '<header class="bigcontainer verified-partners-head"><a href="#/reference" class="smallcap dark">← REFERENCE</a><h1>협력업체 소개</h1></header>'+
 '<section class="bigcontainer verified-partners-section" aria-labelledby="logoBrandTitle">'+
 '<div class="verified-section-heading"><h2 id="logoBrandTitle">브랜드 · 기업</h2><span>BRANDS & COMPANIES</span></div>'+
 '<div class="verified-logo-grid" role="list">'+actualBrandPartnerLogos.map(actualPartnerLogoCard).join("")+'</div></section>'+
 '<section class="verified-public-wrap" aria-labelledby="logoPublicTitle">'+
 '<div class="bigcontainer verified-partners-section verified-public-section">'+
 '<div class="verified-section-heading"><h2 id="logoPublicTitle">협업 정부기관 · 유관단체</h2><span>PUBLIC & ASSOCIATED ORGANIZATIONS</span></div>'+
 '<h3 class="verified-subheading">정부 · 공공기관</h3>'+
 '<div class="verified-logo-grid" role="list">'+actualGovernmentLogos.map(actualPartnerLogoCard).join("")+'</div>'+
 '<h3 class="verified-subheading second">협회 · 교육기관 · 유관단체</h3>'+
 '<div class="verified-logo-grid" role="list">'+actualAssociationLogos.map(actualPartnerLogoCard).join("")+'</div>'+
 '</div></section>'+
 '<footer class="bigcontainer verified-partners-foot">'+
 '<a href="#/reference" class="back">← 목록으로 돌아가기</a></footer></main>';
}

function creatorReferenceDetail(){
const flows=[
["01","크리에이터 협의","타깃 시청자·계정 성격·콘텐츠 방향 검토"],
["02","콘텐츠 기획","상품 사용 장면, 광고 표현, 촬영 일정 및 게시 조건 정리"],
["03","라이브커머스 운영","상품 선정, 방송 구성, 설명 시나리오, 판매 링크 및 방송 일정 협의"],
["04","사후 운영","게시 결과 확인, 문의·주문·정산과 후속 콘텐츠 개선점 검토"]
];
const items=[
["숏폼·콘텐츠 제작","도우인(抖音)·샤오홍슈(小红书) 등 플랫폼 성격에 맞는 촬영·편집·게시 계획"],
["크리에이터 협업","크리에이터 선별, 제품 시딩, 촬영 범위, 콘텐츠 사용권 및 정산 조건"],
["현지 라이브커머스","제품 설명, 호스트 구성, 플랫폼 판매 링크, 방송 전후 CS·정산 역할 협의"],
["성과와 리스크 검토","조회·도달·반응과 주문 전환 지표를 분리해서 확인하고 개선 방향 제안"]
];
return '<div class="creator-case bigcontainer"><a class="smallcap dark" href="#/reference">← REFERENCE</a>'+
'<header class="creator-case-hero"><div><span class="smallcap">CHINA / CREATOR · SHORTFORM · LIVE COMMERCE</span>'+
'<h1>중국 크리에이터<br>협업</h1><p>현지 콘텐츠 제작부터 라이브커머스 방송, 판매 전후의 운영 조건까지 한 흐름으로 설계합니다.</p>'+
'<div class="creator-case-pills"><span>抖音 DOUYIN</span><span>小红书 REDNOTE</span><span>SHORTFORM</span><span>LIVE COMMERCE</span></div></div>'+
'<div class="creator-case-photo">'+photo("creator","중국 크리에이터 및 현지 콘텐츠 협업 현장")+'</div></header>'+
'<section class="creator-work"><div><span class="smallcap">WORK AREAS</span><h2>콘텐츠와 판매 운영을<br>분리하지 않습니다.</h2></div><div class="creator-work-grid">'+items.map((v,i)=>'<article><span>0'+(i+1)+'</span><h3>'+v[0]+'</h3><p>'+v[1]+'</p></article>').join('')+'</div></section>'+
'<section class="creator-case-media"><figure>'+photo("live","중국 현지 라이브커머스 진행 이미지")+'<figcaption>라이브커머스 방송 구성과 호스트·제품 설명 협의</figcaption></figure><figure>'+photo("sale","중국 라이브커머스 상품 소개 및 판매 운영 이미지")+'<figcaption>제품 소개·링크·주문 관리의 운영 흐름</figcaption></figure></section>'+
'<section class="creator-process"><div><span class="smallcap">EXECUTION FLOW</span><h2>실무 진행 단계</h2><p>프로젝트의 사업 목적과 플랫폼 정책에 따라 실행 범위를 정합니다.</p></div><div class="creator-process-grid">'+flows.map(f=>'<article><span>'+f[0]+'</span><h3>'+f[1]+'</h3><p>'+f[2]+'</p></article>').join('')+'</div></section>'+
'<div class="creator-case-foot"><a href="#/contact">중국 크리에이터·라이브커머스 협업 문의 ↗</a></div>'+
'<a href="#/reference" class="back">← 목록으로 돌아가기</a></div>';
}

/* Shared 2026 Shanghai K-POP event archive: 30 distinct on-site photographs. */
const eventGalleryDarkPhotos=new Set(["archive/audience-10.webp","archive/audience-11.webp","archive/audience-12.webp","archive/audience-04.webp","archive/people-01.webp","archive/stage-02.webp","archive/stage-07.webp"]);
const eventGalleryPhotos=["archive/audience-05.webp","archive/audience-09.webp","archive/audience-08.webp","archive/people-02.webp","archive/audience-01.webp","archive/audience-10.webp","archive/audience-03.webp","archive/people-12.webp","archive/audience-07.webp","archive/people-03.webp","archive/audience-06.webp","archive/people-01.webp","archive/audience-04.webp","archive/people-04.webp","archive/audience-11.webp","archive/people-05.webp","archive/audience-02.webp","archive/people-07.webp","archive/audience-12.webp","archive/people-08.webp","archive/people-09.webp","archive/people-10.webp","archive/stage-01.webp","archive/stage-02.webp","archive/stage-03.webp","archive/stage-04.webp","archive/stage-05.webp","archive/stage-07.webp","archive/stage-09.webp","archive/stage-11.webp"];
const eventGalleryLabels=eventGalleryPhotos.map((file,i)=>{
const category=file.includes("audience-")?"관람객·현장 전경":file.includes("people-")?"참가자·행사 현장":"K-POP 무대";
return "상하이 K-POP 행사 "+category+" 사진 "+String(i+1).padStart(2,"0");
});
let eventGalleryIndex=-1;
function eventReferenceDetail(){
const gallery=eventGalleryPhotos.map((file,i)=>'<button type="button" class="event-gallery-item'+(i%9===0?" wide":"")+'" data-event-photo="'+i+'" aria-label="'+eventGalleryLabels[i]+' 확대 보기">'+
'<img class="event-graded-photo'+(eventGalleryDarkPhotos.has(file)?' event-photo-lowlight':'')+'" src="/assets/cg-img/'+file+'" alt="'+eventGalleryLabels[i]+'" loading="'+(i<5?"eager":"lazy")+'" decoding="async">'+
'<span class="event-photo-number">'+String(i+1).padStart(2,"0")+' / 30</span></button>').join("");
return '<div class="event-page">'+
'<section class="event-film" aria-label="상하이 K-POP NEXT STAGE 행사 하이라이트 영상">'+
'<video id="eventFilm" autoplay muted loop playsinline preload="auto" poster="/assets/cg-img/archive/audience-09.webp" aria-label="2026 상하이 K-POP NEXT STAGE 행사 하이라이트 영상">'+
'<source src="/assets/cg-video/event-highlight-01-1080p.mp4?v=fullhd-20261220" type="video/mp4">'+
'동영상을 지원하지 않는 브라우저입니다. 아래 행사 사진을 확인해 주세요.</video>'+
'<div class="event-film-shade" aria-hidden="true"></div>'+
'<div class="event-film-content"><span class="event-eyebrow">COREGATE GLOBAL / PROJECT ARCHIVE</span>'+
'<h1>K-POP NEXT STAGE <span>SHANGHAI</span></h1>'+
'</div>'+
'<div class="event-film-controls">'+
'<span class="event-video-quality" title="기존 행사 원본 Full HD 영상">FULL HD · 1080P</span>'+
'<button type="button" data-event-play aria-label="영상 재생 또는 일시정지">일시정지 Ⅱ</button>'+
'<button type="button" data-event-sound aria-label="영상 소리 켜기 또는 끄기">소리 켜기 ♫</button>'+
'</div>'+
'<button type="button" class="event-film-scroll" data-event-scroll>현장 사진 보기 ↓</button>'+
'</section>'+
'<section id="eventGallery" class="event-gallery-section bigcontainer" aria-labelledby="eventGalleryHeading">'+
'<div class="event-gallery-heading"><div><span class="smallcap dark">PHOTO ARCHIVE / SHANGHAI</span><h2 id="eventGalleryHeading">현장 사진 <em>30</em></h2></div></div>'+
'<div class="event-gallery-grid">'+gallery+'</div>'+
'<div class="event-gallery-note">'+
'<a href="#/reference" class="back">← 전체 프로젝트로 돌아가기</a></div></section></div>';
}
function syncEventFilmButtons(){
const film=id("eventFilm");
if(!film)return;
const play=document.querySelector("[data-event-play]"),sound=document.querySelector("[data-event-sound]");
if(play){play.textContent=film.paused?"재생 ▶":"일시정지 Ⅱ";play.setAttribute("aria-pressed",String(!film.paused))}
if(sound){sound.textContent=film.muted?"소리 켜기 ♫":"소리 끄기 ♪";sound.setAttribute("aria-pressed",String(!film.muted))}
}
function initEventFilm(){
const film=id("eventFilm");if(!film)return;
["play","pause","volumechange","loadedmetadata"].forEach(evt=>film.addEventListener(evt,syncEventFilmButtons));
if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){film.pause();syncEventFilmButtons();return}
const p=film.play();
if(p&&typeof p.catch==="function")p.catch(syncEventFilmButtons);
syncEventFilmButtons();
}
function showEventPhoto(i){
if(!Number.isInteger(i)||i<0||i>=eventGalleryPhotos.length)return;
eventGalleryIndex=i;
const layer=id("modalLayer");if(!layer)return;
layer.innerHTML='<div class="event-lightbox" id="eventLightbox" role="presentation" data-photo-dismiss>'+
'<div class="event-lightbox-dialog" role="dialog" aria-modal="true" aria-label="행사 사진 확대 보기">'+
'<div class="event-lightbox-top"><span>SHANGHAI / PHOTO '+String(i+1).padStart(2,"0")+' OF 30</span><button type="button" data-photo-close aria-label="사진 확대 닫기">✕</button></div>'+
'<figure><img class="event-graded-photo'+(eventGalleryDarkPhotos.has(eventGalleryPhotos[i])?' event-photo-lowlight':'')+'" src="/assets/cg-img/'+eventGalleryPhotos[i]+'" alt="'+eventGalleryLabels[i]+'"></figure>'+
'<div class="event-lightbox-actions"><button type="button" data-photo-prev aria-label="이전 사진">← 이전 사진</button>'+
'<span>'+eventGalleryLabels[i]+'</span><button type="button" data-photo-next aria-label="다음 사진">다음 사진 →</button></div>'+
'</div></div>';
document.body.classList.add("no-scroll");
layer.querySelector("[data-photo-close]").focus();
}
function stepEventPhoto(direction){
if(eventGalleryIndex<0)return;
showEventPhoto((eventGalleryIndex+direction+eventGalleryPhotos.length)%eventGalleryPhotos.length);
}

const places=[
{city:"SEOUL",title:"브랜드·수출 기획",img:"seoul",desc:cityProfiles.SEOUL.lead,address:"서울특별시 강남구 테헤란로 152 강남파이낸스센터41층",officeLabel:"SEOUL OFFICE",x:33,y:52},
{city:"SHANGHAI",title:"현지 유통·커머스",img:"commerce",desc:cityProfiles.SHANGHAI.lead,address:"Level 29, Tower A, THREE ITC, No. 183 Hongqiao Road, Xuhui, Shanghai 200030, China",officeLabel:"SHANGHAI OFFICE",x:62,y:48},
{city:"QINGDAO · LINYI",title:"바이어 상담 및 유통·물류 연계",img:"logistics",desc:cityProfiles["QINGDAO · LINYI"].lead,x:51,y:39},
{city:"HEFEI",title:"Anhui Lanningqing Culture Media Co., Ltd. · 현지 운영",img:"studio",desc:cityProfiles.HEFEI.lead,address:"Room B921, Tower B, Weilan Business Port, Zhengwu District, Shushan District, Hefei, Anhui, China",officeLabel:"ANHUI LANNINGQING · HEFEI OFFICE",x:77,y:67}
];
function team(){return '<section class="team-title bigcontainer"><p class="smallcap">OUR NETWORK</p><h1>TEAM</h1></section>'+
'<section class="bigcontainer map-and-info">'+
'<div class="team-geo-shell"><div class="team-map-heading"><span>COREGATE GLOBAL / NETWORK</span><button type="button" class="team-map-mode" data-geo-switch aria-pressed="false">상세 지도 보기 ↗</button></div>'+
'<div id="teamGeoMap" class="team-geo-map" role="region" aria-label="실제 한국·중국 지형 지도와 도시 중심 지점">'+
'<div class="team-geo-local"><img class="team-geo-vector" src="/assets/coregate-east-asia-network-map.svg" alt="Natural Earth 기반 한국·중국 지형. 서울, 상하이, 칭다오, 린이, 허페이 도시 중심 표시" loading="eager">'+
teamGeoLocations.map(info=>'<button type="button" class="team-static-hotspot'+(info.place===0?" selected":"")+'" data-geo-place="'+info.place+'" aria-label="'+info.label+' 업무 상세 보기" title="'+info.label+'" style="left:'+((info.lng-94)/46*100).toFixed(3)+'%;top:'+((teamGeoMerc(47)-teamGeoMerc(info.lat))/(teamGeoMerc(47)-teamGeoMerc(24))*100).toFixed(3)+'%"><span class="sr-only">'+info.label+'</span></button>').join('')+'</div></div>'+
'<div class="team-map-footer"><span>SEOUL &nbsp; / &nbsp; SHANGHAI &nbsp; / &nbsp; QINGDAO · LINYI &nbsp; / &nbsp; HEFEI</span></div>'+
'<p id="teamMapStatus" class="team-map-status" role="status" aria-live="polite" hidden></p></div>'+
'<div class="map-panel" id="mapPanel">'+placePanel(0)+'</div></section>'}
function placePanel(i){const p=places[i],profile=cityProfiles[p.city];return '<h3>'+p.city+'</h3><figure>'+photo(p.img,p.city+" 분야 관련 이미지")+'</figure><strong class="network-panel-title">'+p.title+'</strong><p>'+p.desc+'</p><ul class="network-panel-list">'+profile.work.slice(0,2).map(s=>'<li>'+s+'</li>').join('')+'</ul>'+(p.address?'<address class="map-office-address"><b>'+(p.officeLabel||"CONTACT ADDRESS")+'</b><br>'+p.address+'</address>':'')+'<a class="network-panel-link" href="'+profile.href+'">'+profile.cta+' ↗</a><div class="map-buttons">'+places.map((x,k)=>'<button type="button" data-place="'+k+'" class="'+(k===i?"sel":"")+'">'+x.city+'</button>').join('')+'</div>'}
const updates=[
{id:"u1",cat:"culture",date:"2026.11",title:"상하이 K-POP NEXT STAGE 행사 기록",img:"stage",ref:"shanghai-event"},
{id:"u2",cat:"trade",date:"2026",title:"중국 소비재 협력·상담 프로젝트",img:"qingdao",ref:"china-market"},
{id:"u3",cat:"education",date:"2026",title:"크리에이터 실무 교육 사례",img:"education",ref:"education"},
{id:"u4",cat:"creator",date:"2026",title:"중국 현지 크리에이터 콘텐츠 협업",img:"creator",ref:"creator"}];
function newsletter(){return '<section class="newsletter-title bigcontainer"><p class="smallcap">COREGATE GLOBAL</p><h1>현장 소식</h1><p class="copy" style="margin:18px 0">확인 가능한 프로젝트와 실무 기록을 소개합니다.</p></section><div class="bigcontainer"><div class="news-tabs"><button class="sel" type="button" data-news="all">전체</button><button type="button" data-news="culture">문화사업</button><button type="button" data-news="trade">유통</button><button type="button" data-news="education">교육</button><button type="button" data-news="creator">콘텐츠</button></div><div class="newsletter-list" id="newsContent">'+updates.map(newsRow).join('')+'</div></div>'}
function newsRow(n){return '<article class="newsrow">'+photo(n.img,n.title)+'<div><a href="#/reference/'+n.ref+'"><h3>'+n.title+'</h3></a><p>'+n.date+' · 프로젝트 기록</p></div><a href="#/reference/'+n.ref+'" aria-label="'+n.title+' 보기">↗</a></article>'}
function about(){return '<section class="about-cover">'+photo("place","중국 사업 관련 현장")+ '<div class="overlay"><span class="smallcap">ABOUT COREGATE GLOBAL</span><h1>한국과 중국 사이,<br>실행을 연결합니다.</h1><p>화장품 유통 · 크리에이터 · K-POP · 교육</p></div></section><section class="about-body bigcontainer"><div class="platforms-grid"><div><span class="smallcap">OUR APPROACH</span><h2>사업은 관계에서 시작하고,<br>실행으로 이어집니다.</h2><p>제품을 중국에 소개하는 일과 실제 판매 운영은 다릅니다. 브랜드 준비 단계와 협업 조건을 확인한 뒤 가능한 업무부터 검토합니다.</p>'+btn("사업 문의","contact")+'</div><div>'+photo("qingdao","중국 소비재 현장")+'</div></div></section><section class="offer-section"><div class="bigcontainer" style="padding:70px 0"><div class="offer-header"><h2>브랜드와 사업을 연결하는 협업 구조</h2><p>현지 업무의 역할과 자료, 일정을 분명하게 협의합니다.</p></div><div class="city-circles">'+cityList.map(c=>'<button class="city" type="button" data-city="'+c[0]+'" aria-label="'+c[0]+' / '+c[1]+' 상세 업무 보기">'+photo(c[2],c[0]+" 분야 이미지")+'<strong>'+cityMarkup(c[0])+'</strong><span>'+c[1]+'</span></button>').join('')+'</div></div></section>'}

/* Contact page office location map. Building/geographic references are
   from the already published office addresses, with externally verified
   landmark/building locations. Map provider determines final POI position. */
const contactOfficeMaps=[
 {key:"SEOUL",place:"GANGNAM FINANCE CENTER",embed:"https://www.openstreetmap.org/export/embed.html?bbox=127.0327%2C37.4978%2C127.0403%2C37.5023&layer=mapnik&marker=37.5000263%2C127.0365456",open:"https://www.google.com/maps/dir/?api=1&destination=Gangnam%20Finance%20Center%2C%20152%20Teheran-ro%2C%20Gangnam-gu%2C%20Seoul"},
 {key:"SHANGHAI",place:"THREE ITC · TOWER A",embed:"https://www.amap.com/ssr/embed/search?keyword="+encodeURIComponent("上海市徐汇区虹桥路183号徐家汇中心三期A座")+"&lng=121.430&lat=31.196&zoom=16&city=310000&platform=pc&src=coregateglobal",open:"https://uri.amap.com/search?keyword="+encodeURIComponent("上海市徐汇区虹桥路183号徐家汇中心三期A座")+"&city=310000&view=map&src=coregateglobal"},
 {key:"HEFEI",place:"WEILAN BUSINESS PORT · TOWER B",embed:"https://www.amap.com/ssr/embed/search?keyword="+encodeURIComponent("合肥市蜀山区蔚蓝商务港B座")+"&lng=117.233801&lat=31.813306&zoom=16&city=340100&platform=pc&src=coregateglobal",open:"https://www.amap.com/place/B0227180WM"}
];
function contactOfficeMap(){
 return '<section class="office-map-shell" aria-label="사무실 위치 지도">'+
 '<div class="office-map-tabs" role="group" aria-label="지도 도시 선택">'+
 contactOfficeMaps.map((p,i)=>'<button type="button" data-contact-map="'+i+'" class="'+(i===0?'selected':'')+'" aria-pressed="'+(i===0?'true':'false')+'">'+p.key+'</button>').join('')+'</div>'+
 '<div class="office-map-frame-box"><iframe id="contactOfficeMapFrame" src="'+contactOfficeMaps[0].embed.replace(/&/g,"&amp;")+'" title="서울 강남파이낸스센터 위치 지도" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>'+
 '<div class="office-map-foot"><strong id="contactOfficeMapPlace">'+contactOfficeMaps[0].place+'</strong>'+
 '<a id="contactOfficeMapLink" href="'+contactOfficeMaps[0].open.replace(/&/g,"&amp;")+'" target="_blank" rel="noopener noreferrer">지도 · 길찾기 ↗</a></div>'+
 '</section>';
}
function selectContactOfficeMap(index){
 if(!Number.isInteger(index)||index<0||index>=contactOfficeMaps.length)return;
 const office=contactOfficeMaps[index],frame=id("contactOfficeMapFrame"),link=id("contactOfficeMapLink"),place=id("contactOfficeMapPlace");
 if(!frame||!link||!place)return;
 document.querySelectorAll("[data-contact-map]").forEach(b=>{
   const active=Number(b.dataset.contactMap)===index;
   b.classList.toggle("selected",active);
   b.setAttribute("aria-pressed",String(active));
 });
 if(frame.src!==office.embed)frame.src=office.embed;
 frame.title=office.key+" "+office.place+" 위치 지도";
 link.href=office.open;
 place.textContent=office.place;
}

function contact(){return '<section class="bigcontainer contact"><span class="smallcap">CONTACT US</span><h1 style="margin-top:16px">협업을 이야기해 보세요.</h1><p class="copy" style="margin-top:20px">제품과 시장, 현재 준비 상황을 알려주시면 검토 가능한 범위부터 확인합니다.</p><div class="contact-cols"><div><h2 style="font-size:23px">COREGATE GLOBAL</h2><p class="copy"><a href="mailto:zesia@coregateglobal.com">zesia@coregateglobal.com</a></p><div class="office-locations"><div class="office-location"><span class="smallcap">SEOUL OFFICE</span><address>서울특별시 강남구 테헤란로 152 강남파이낸스센터41층</address></div><div class="office-location"><span class="smallcap">SHANGHAI OFFICE</span><address>Level 29, Tower A, THREE ITC, No. 183 Hongqiao Road, Xuhui, Shanghai 200030, China</address></div><div class="office-location"><span class="smallcap">ANHUI · HEFEI OFFICE</span><p class="office-partner-name">Anhui Lanningqing Culture Media Co., Ltd.</p><address>Room B921, Tower B, Weilan Business Port, Zhengwu District, Shushan District, Hefei, Anhui, China</address></div></div>'+contactOfficeMap()+'</div><form id="contactForm"><label for="c_company">회사명 / 브랜드명 *</label><input id="c_company" name="company" required maxlength="100"><label for="c_name">담당자명 *</label><input id="c_name" name="name" required maxlength="80"><label for="c_email">이메일 *</label><input id="c_email" name="email" type="email" required><label for="c_type">문의 분야 *</label><select id="c_type" name="type"><option>중국 시장 진출</option><option>한중 유통</option><option>라이브커머스</option><option>인플루언서 운영</option><option>K-POP 문화사업</option><option>교육</option><option>기타</option></select><label for="c_msg">협업 문의 내용 *</label><textarea id="c_msg" name="message" required minlength="10"></textarea><label><input type="checkbox" name="consent" required style="width:auto;margin-right:5px"> 회신을 위한 개인정보 이용에 동의합니다. <a href="/privacy.html" target="_blank" rel="noopener">개인정보처리방침</a></label><button type="submit">이메일 작성하기 ↗</button></form></div></section>'}
function service(path){const m=features.find(f=>f.path===path)||(path==="live"?{title:"라이브커머스를 준비하고 계신가요?",subtitle:"콘텐츠·라이브커머스",copy:"상품 소개와 라이브 방송, 링크·정산 등 운영 조건을 검토합니다."}:path==="education"?{title:"플랫폼 실무 교육이 필요하신가요?",subtitle:"인플루언서 실무 교육",copy:"촬영과 숏폼 제작, 현지 플랫폼 실무 교육에 필요한 내용을 협의합니다."}:null);if(!m){return home()}const key=path==="culture"?"stage":path==="creator"?"creator":path==="market"?"chinaMarketAerial":path==="distribution"?"logistics":path==="live"?"live":path==="education"?"education":"brand";return '<section class="bigcontainer" style="padding:75px 0"><a href="#/home" class="smallcap">← HOME</a><h1 style="font-size:clamp(29px,4vw,55px);line-height:1.5;margin:38px 0">'+m.subtitle+'</h1><div class="platforms-grid"><div>'+photo(key,path==="market"?"중국 상하이의 상업지구와 유통 상권 전경":m.subtitle)+'</div><div><h2 class="h2">'+m.title+'</h2><p class="copy" style="margin:30px 0">'+m.copy+'</p>'+btn("상담 신청","contact")+'</div></div></section>'}
function modal(key){const root=id("modalLayer"),p=cityProfiles[key];if(!p)return;root.innerHTML='<div class="modal-root" role="presentation"><div class="modal city-modal" role="dialog" aria-modal="true" aria-labelledby="modalTitle" aria-describedby="modalDescription"><button class="close" type="button" aria-label="닫기" data-dismiss="1">×</button><span class="city-modal-overline">'+p.category+'</span><h2 id="modalTitle">'+key+'</h2><h3>'+p.heading+'</h3><p id="modalDescription">'+p.lead+'</p><div class="city-modal-services"><h4>주요 협력 업무</h4><ul>'+p.work.map(s=>'<li>'+s+'</li>').join('')+'</ul></div><div class="city-modal-actions"><a class="primary" href="'+p.href+'">'+p.cta+' ↗</a><a class="secondary" href="#/contact">사업 상담하기 →</a></div></div></div>';document.body.classList.add("no-scroll");root.querySelector(".close").focus()}
function closeModal(){id("modalLayer").innerHTML="";document.body.classList.remove("no-scroll")}

/* Geographic base map: Leaflet/OSM tiles with a locally hosted Natural Earth
   fallback map. Each marker is the city centre, never a street office geocode. */
const teamGeoMerc=lat=>Math.log(Math.tan(Math.PI/4+lat*Math.PI/360));
const teamGeoLocations=[
{label:"SEOUL",lat:37.5665,lng:126.9780,place:0},
{label:"SHANGHAI",lat:31.2304,lng:121.4737,place:1},
{label:"QINGDAO",lat:36.0669,lng:120.3827,place:2},
{label:"LINYI",lat:35.06306,lng:118.34278,place:2},
{label:"HEFEI",lat:31.8206,lng:117.2273,place:3}
];
let teamGeoMap=null,teamGeoMarkers=[],teamMapLibraryPromise=null,teamGeoStaticMarkup=null,teamGeoViewingStreet=false;
function loadTeamMapLibrary(){
if(window.L && typeof window.L.map==="function")return Promise.resolve(window.L);
if(teamMapLibraryPromise)return teamMapLibraryPromise;
teamMapLibraryPromise=new Promise((resolve,reject)=>{
const link=document.createElement("link");
link.rel="stylesheet";link.href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
link.crossOrigin="anonymous";
const cssReady=new Promise((done,fail)=>{link.onload=done;link.onerror=()=>fail(new Error("Map stylesheet unavailable"))});
document.head.appendChild(link);
const script=document.createElement("script");
script.src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
script.crossOrigin="anonymous";
const scriptReady=new Promise((done,fail)=>{script.onload=done;script.onerror=()=>fail(new Error("Map library unavailable"))});
document.head.appendChild(script);
Promise.all([cssReady,scriptReady]).then(()=>{if(window.L)resolve(window.L);else reject(new Error("Map library did not initialise"))},reject)
});
return teamMapLibraryPromise;
}
function makeTeamGeoPin(selected){
return L.divIcon({className:"team-geo-pin"+(selected?" selected":""),html:'<span class="team-geo-pin-dot"></span>',iconSize:[24,24],iconAnchor:[12,12]});
}
function selectTeamPlace(i){
const panel=id("mapPanel");
if(!panel||!Number.isInteger(i)||i<0||i>=places.length)return;
panel.innerHTML=placePanel(i);
teamGeoMarkers.forEach(m=>m.marker.setIcon(makeTeamGeoPin(m.place===i)));id("teamGeoMap")?.querySelectorAll("[data-geo-place]").forEach(btn=>btn.classList.toggle("selected",Number(btn.dataset.geoPlace)===i));
}
function cleanupTeamMap(){
if(teamGeoMap){teamGeoMap.remove();teamGeoMap=null;}
teamGeoMarkers=[];teamGeoViewingStreet=false;
}
function toggleTeamMapMode(){
const holder=id("teamGeoMap"),button=document.querySelector("[data-geo-switch]");
if(!holder||!button)return;
const msg=id("teamMapStatus");
if(teamGeoViewingStreet){
cleanupTeamMap();holder.innerHTML=teamGeoStaticMarkup||"";teamGeoStaticMarkup=null;
button.textContent="상세 지도 보기 ↗";button.setAttribute("aria-pressed","false");
holder.classList.remove("is-street-map");
if(msg)msg.hidden=true;
}else{
teamGeoStaticMarkup=holder.innerHTML;teamGeoViewingStreet=true;
holder.classList.add("is-street-map");button.textContent="디자인 지도로 돌아가기 ↶";button.setAttribute("aria-pressed","true");
initTeamGeoMap();
}
}
function initTeamGeoMap(){
const holder=id("teamGeoMap");
if(!holder)return;
loadTeamMapLibrary().then(()=>{
if(id("teamGeoMap")!==holder||teamGeoMap||!teamGeoViewingStreet)return;
holder.innerHTML="";
const map=L.map(holder,{scrollWheelZoom:false,zoomControl:true,attributionControl:true,preferCanvas:false});
teamGeoMap=map;
let tileOk=false,tileFailed=0;
const tiles=L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{
maxZoom:18,minZoom:3,
attribution:'&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors'
});
tiles.on("tileload",()=>{tileOk=true});
tiles.on("tileerror",()=>{tileFailed++;if(!tileOk&&tileFailed>=3){const msg=id("teamMapStatus");if(msg){msg.hidden=false;msg.textContent="지도 타일 연결이 제한되어, 실제 지형에 기반한 대체 지도가 표시됩니다.";}}});
tiles.addTo(map);
teamGeoMarkers=teamGeoLocations.map(info=>{
const marker=L.marker([info.lat,info.lng],{icon:makeTeamGeoPin(info.place===0),keyboard:true,title:info.label+" 협력 지역 보기",alt:info.label+" 협력 지역"});
marker.addTo(map).bindTooltip(info.label,{permanent:true,direction:"top",offset:[0,-13],className:"team-geo-tooltip"});
marker.on("click",()=>selectTeamPlace(info.place));
return {place:info.place,marker};
});
map.fitBounds([[28.7,112.5],[42.7,133.8]],{animate:false,padding:[8,10],maxZoom:6});
requestAnimationFrame(()=>{if(teamGeoMap===map)map.invalidateSize(false)});
}).catch(()=>{
if(id("teamGeoMap")!==holder||!teamGeoViewingStreet)return;
teamGeoViewingStreet=false;holder.classList.remove("is-street-map");
holder.innerHTML=teamGeoStaticMarkup||holder.innerHTML;teamGeoStaticMarkup=null;
const modeBtn=document.querySelector("[data-geo-switch]");
if(modeBtn){modeBtn.textContent="상세 지도 보기 ↗";modeBtn.setAttribute("aria-pressed","false");}
/* Natural Earth map and clickable coordinates stay in place when external tiles are unavailable. */
const msg=id("teamMapStatus");
if(msg){msg.hidden=false;msg.textContent="실제 국가 경계와 도시 위치를 표시하는 대체 지도를 사용 중입니다. 지도의 지점을 클릭하면 지역 정보를 볼 수 있습니다.";}
});
}

let observer=null;
function initMotion(){if(observer)observer.disconnect();observer=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add("in-view")})},{threshold:.1,rootMargin:"0px 0px -20px 0px"});document.querySelectorAll(".fade-rise").forEach(el=>observer.observe(el));if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){document.querySelectorAll(".fade-rise").forEach(x=>x.classList.add("in-view"))}}
function render(){closeModal();cleanupTeamMap();const parts=(location.hash||"#/home").slice(2).split("/"),page=parts[0]||"home",sub=parts[1]||"";const site=id("root");site.innerHTML=page==="home"?home():page==="reference"?(sub?referenceDetail(sub):reference()):page==="team"?team():page==="newsletter"?newsletter():page==="about"?about():page==="contact"?contact():page==="service"?service(sub):home();document.querySelectorAll("[data-nav]").forEach(n=>n.classList.toggle("current",n.dataset.nav===page));id("siteNav").classList.remove("open");id("menuMobile").setAttribute("aria-expanded","false");window.scrollTo({top:0,behavior:"instant"});document.title=page==="home"?"COREGATE GLOBAL | 한국·중국 브랜드 진출과 현지 커머스": "COREGATE GLOBAL | "+page.toUpperCase();initMotion();if(page==="reference"&&sub==="shanghai-event")initEventFilm()}
let animating=false;function scrollUpdate(){if(animating)return;animating=true;requestAnimationFrame(()=>{const pts=document.querySelectorAll(".pull-panel");pts.forEach((panel,i)=>{const next=pts[i+1];if(!next)return;const top=next.getBoundingClientRect().top;const h=window.innerHeight-72;const fraction=Math.max(0,Math.min(1,(h-top)/h));panel.style.filter="brightness("+(1-.085*fraction)+")";panel.style.transform="scale("+(1-.027*fraction)+")"});const road=id("roadCurve");if(road){const box=road.getBoundingClientRect();let p=Math.max(0,Math.min(1,(window.innerHeight-box.top)/window.innerHeight));road.style.strokeDashoffset=String(-p*100)}animating=false})}
function clickDelegate(e){const officeMapButton=e.target.closest("[data-contact-map]");if(officeMapButton){selectContactOfficeMap(Number(officeMapButton.dataset.contactMap));return}const scrollToGallery=e.target.closest("[data-event-scroll]");if(scrollToGallery){const gallery=id("eventGallery");if(gallery)gallery.scrollIntoView({behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth",block:"start"});return}const photo=e.target.closest("[data-event-photo]");if(photo){showEventPhoto(Number(photo.dataset.eventPhoto));return}if(e.target.closest("[data-photo-close]")||e.target.id==="eventLightbox"){eventGalleryIndex=-1;closeModal();return}if(e.target.closest("[data-photo-prev]")){stepEventPhoto(-1);return}if(e.target.closest("[data-photo-next]")){stepEventPhoto(1);return}const filmBtn=e.target.closest("[data-event-play]");if(filmBtn){const film=id("eventFilm");if(film){if(film.paused){const p=film.play();if(p?.catch)p.catch(syncEventFilmButtons)}else film.pause();syncEventFilmButtons()}return}const soundBtn=e.target.closest("[data-event-sound]");if(soundBtn){const film=id("eventFilm");if(film){film.muted=!film.muted;syncEventFilmButtons()}return}const mode=e.target.closest("[data-geo-switch]");if(mode){toggleTeamMapMode();return}const staticPin=e.target.closest("[data-geo-place]");if(staticPin){selectTeamPlace(Number(staticPin.dataset.geoPlace));return}const city=e.target.closest("[data-city]");if(city){if(cityProfiles[city.dataset.city])modal(city.dataset.city);return}
const offer=e.target.closest("[data-service]");if(offer){location.hash="#/service/"+offer.dataset.service;return}
const ref=e.target.closest("[data-ref]");if(ref){location.hash="#/reference/"+ref.dataset.ref;return}
const f=e.target.closest("[data-filter]");if(f){document.querySelectorAll("[data-filter]").forEach(z=>z.classList.toggle("sel",z===f));id("referenceGrid").innerHTML=references.filter(r=>f.dataset.filter==="all"||r.kind===f.dataset.filter).map(refCard).join("");return}
const n=e.target.closest("[data-news]");if(n){document.querySelectorAll("[data-news]").forEach(z=>z.classList.toggle("sel",z===n));id("newsContent").innerHTML=updates.filter(v=>n.dataset.news==="all"||v.cat===n.dataset.news).map(newsRow).join("");return}
const b=e.target.closest("[data-place]");if(b){selectTeamPlace(Number(b.dataset.place));return}
if(e.target.closest("[data-dismiss]")||e.target.classList.contains("modal-root")){closeModal()}}
function submitDelegate(e){if(e.target.id!=="contactForm")return;e.preventDefault();const f=e.target;if(!f.reportValidity())return;const d=new FormData(f),subject="[코어게이트글로벌 사업 문의] "+d.get("company"),body="회사명: "+d.get("company")+"\n담당자: "+d.get("name")+"\n이메일: "+d.get("email")+"\n분야: "+d.get("type")+"\n내용:\n"+d.get("message");location.href="mailto:zesia@coregateglobal.com?subject="+encodeURIComponent(subject)+"&body="+encodeURIComponent(body)}
id("siteHeader").innerHTML=head();id("siteFooter").innerHTML=foot();id("menuMobile").addEventListener("click",()=>{let nav=id("siteNav");nav.classList.toggle("open");id("menuMobile").setAttribute("aria-expanded",String(nav.classList.contains("open")))});document.addEventListener("click",clickDelegate);document.addEventListener("submit",submitDelegate);addEventListener("hashchange",render);addEventListener("scroll",scrollUpdate,{passive:true});addEventListener("keydown",e=>{if(e.key==="Escape"){eventGalleryIndex=-1;closeModal();return}if(id("eventLightbox")){if(e.key==="ArrowLeft"){e.preventDefault();stepEventPhoto(-1)}if(e.key==="ArrowRight"){e.preventDefault();stepEventPhoto(1)}}});render();
})();