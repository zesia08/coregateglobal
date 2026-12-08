(()=>{'use strict';
const page=document.body.dataset.page;
const dict={
ko:{navAbout:'ABOUT',navServices:'BUSINESS',navProjects:'PROJECTS',navFilms:'FILMS',navContact:'CONTACT',headerInquire:'PROJECT INQUIRY ↗',heroEyebrow:'CROSS-BORDER BUSINESS & CREATIVE PRODUCTION',heroTitle:'시장을 연결하고,<br><em>현장을 움직입니다.</em>',heroText:'한국과 중국을 잇는 브랜드 진출, 크리에이터 커머스, K-콘텐츠. 아이디어를 실제 시장과 무대에서 실행하는 비즈니스 파트너입니다.',heroWork:'OUR WORK',heroWatch:'WATCH THE HIGHLIGHTS',scroll:'SCROLL TO EXPLORE ↓',aboutTitle:'좋은 연결은<br><em>실제 결과로 이어집니다.</em>',aboutLead:'코어게이트글로벌은 브랜드와 현지 시장, 사람과 콘텐츠를 연결하는 한중 비즈니스 실행 파트너입니다.',aboutBody:'제품의 시장 진입부터 유통 파트너 협의, 인플루언서 협업, 라이브커머스와 K-콘텐츠 현장 운영까지. 프로젝트의 성격에 맞는 파트너와 실행 구조를 설계합니다.',aboutNote:'시장·커머스·콘텐츠 실무 협업',businessTitle:'브랜드가 필요로 하는<br><em>다음 단계를 함께합니다.</em>',businessIntro:'단순한 소개나 중개에서 끝나지 않습니다. 기획, 연결, 운영의 단계마다 필요한 실무를 함께합니다.',service1:'중국 시장 진출·유통',service1Desc:'시장 검토, 판매 조건 설계, 현지 파트너·바이어 발굴, 온·오프라인 유통 채널 연계.',service2:'인플루언서·숏폼',service2Desc:'도우인·샤오홍슈·틱톡 크리에이터 협업, 현지화 콘텐츠 기획 및 제작·운영.',service3:'라이브커머스 운영',service3Desc:'상품·판매 구조 기획, 왕홍 및 쇼호스트 협업, 방송과 후속 운영을 위한 실행 연계.',service4:'K-콘텐츠·브랜드 행사',service4Desc:'K-POP 프로그램, 브랜드 체험, 협찬 프로젝트, 영상 콘텐츠와 현장 운영 기획.',projectsTitle:'말보다 선명한<br><em>프로젝트의 장면들.</em>',projectsIntro:'실제로 참여한 프로젝트의 활동과 역할을 사진과 영상으로 소개합니다.',featureDesc:'2026 상하이 한풍제 K-POP 경연 프로그램. 한국 엔터테인먼트 협력, 참가자 프로그램, 무대 운영과 현장 콘텐츠 기록까지.',viewCase:'VIEW CASE STUDY',workBeauty:'한국 스킨케어 브랜드의 중국 시장 진출, 왕홍 협업과 판매 운영 테스트.',workB2B:'소비재 브랜드와 중국 현지 바이어·유통 네트워크를 연결하는 사업 협의 및 실행 지원.',workInquiry:'협력 가능 범위 문의 ↗',filmsTitle:'현장의 에너지를,<br><em>영상으로 만나다.</em>',filmsIntro:'상하이 한풍제 K-POP NEXT STAGE 현장을 담은 하이라이트 필름. 행사 전체의 분위기와 무대 장면을 확인할 수 있습니다.',film1Title:'2026 K-POP NEXT STAGE 하이라이트 01',film2Title:'2026 K-POP NEXT STAGE 하이라이트 02',filmsMore:'프로젝트 사진 더 보기 ↗',galleryTitle:'그날의 현장을<br><em>가까이에서.</em>',galleryIntro:'관객, 퍼포먼스, 현장 운영. 실제 행사 영상에서 선별한 장면을 담았습니다.',gallerySource:'PHOTO SOURCE · 2026 SHANGHAI EVENT FILM',allPhotos:'프로젝트 자세히 보기 ↗',contactTitle:'다음 프로젝트를,<br><em>함께 시작합시다.</em>',contactText:'브랜드의 제품, 목표 시장과 필요한 업무를 알려주세요. 프로젝트에 맞는 협업 방식부터 검토하겠습니다.',contactHint:'회사명 · 목표 시장 · 요청 업무 · 희망 일정을 적어 보내주시면 협업 범위를 검토하겠습니다.',copyEmail:'이메일 주소 복사 ↗',footerTag:'KOREA × CHINA / BUSINESS, COMMERCE & CONTENT',caseHeroText:'문화 콘텐츠와 브랜드가 만나는 상하이의 현장.',caseOverviewTitle:'무대에서 시작해<br><em>콘텐츠로 이어지다.</em>',caseOverviewText:'2026년 11월, 상하이 한풍제와 연계해 K-POP NEXT STAGE 프로그램을 운영했습니다.',caseOverviewDesc:'한국 엔터테인먼트 협력사, 현지 행사 운영 인력과 함께 K-POP 참가자 프로그램과 무대 진행, 브랜드 협찬·체험 및 촬영 콘텐츠를 조율했습니다. 코어게이트글로벌은 사업 협력과 현장 실행 업무에 참여했습니다.',caseRole:'협력·기획·현장 운영 조율',caseGalleryTitle:'현장 전체의 흐름을<br><em>사진으로 기록하다.</em>',caseGalleryIntro:'참가자, 공연, 브랜드 체험과 행사 운영. 현장에서 촬영된 영상의 선명한 장면을 선정했습니다.',caseFilmsTitle:'현장을 담은<br><em>두 편의 필름.</em>',archiveAll:'사진 36장 더 보기 ↘',archive_stage_title:'무대 위의 순간들.',archive_stage_sub:'K-POP NEXT STAGE의 다양한 퍼포먼스를 사진으로 만나보세요.',archive_audience_title:'현장을 채운 사람들.',archive_audience_sub:'행사장 곳곳의 관객과 무대, 공간의 분위기를 담았습니다.',archive_people_title:'함께 만든 현장.',archive_people_sub:'무대 위 단체 사진부터 현장 관계자, 브랜드 체험 공간까지.',scope1:'파트너·프로그램 협력',scope1Desc:'한국 엔터테인먼트 관계자, 중국 현지 관계자와 프로그램 운영을 협의했습니다.',scope2:'브랜드 현장 프로그램',scope2Desc:'협찬 브랜드의 현장 체험·프로모션 활동을 조율했습니다.',scope3:'현장 콘텐츠 기록',scope3Desc:'공연 및 현장 분위기를 영상·이미지로 기록하고 활용 방안을 검토했습니다.',scopeNote:'※ 프로젝트 소개는 확인된 활동 범위에 근거합니다. 영상·사진의 광고 및 2차 사용에는 별도 권리 확인이 필요합니다.',backHome:'메인 홈페이지로 돌아가기 ↗'},
en:{heroEyebrow:'CROSS-BORDER BUSINESS & CREATIVE PRODUCTION',heroTitle:'Connecting markets.<br><em>Moving ideas forward.</em>',heroText:'Market entry, creator commerce, and K-content connecting Korea and China. We bring people, partners, and real-world execution together.',aboutTitle:'Connections matter.<br><em>Execution makes them real.</em>',aboutLead:'CoreGate Global connects brands, local markets, people, and content through hands-on Korea–China business collaboration.',aboutBody:'From market entry and distribution partner discussions to creator campaigns, live commerce and K-content events, we shape execution around the needs of each project.',aboutNote:'Cross-border commerce and content operations',businessTitle:'From the first conversation<br><em>to the next market.</em>',businessIntro:'Beyond introductions: strategy, partnership coordination and on-the-ground project operation.',service1:'China market entry & distribution',service1Desc:'Market research, commercial terms, local buyers, distribution partner discovery and channel coordination.',service2:'Creators & short-form content',service2Desc:'Douyin, Xiaohongshu and TikTok creator partnerships, localized content planning and production.',service3:'Live commerce operations',service3Desc:'Product and sales planning, host and creator collaboration, livestream and follow-up operational support.',service4:'K-content & brand events',service4Desc:'K-POP programs, experiential campaigns, sponsorship coordination and event content production.',projectsTitle:'A closer look at<br><em>the work behind the scenes.</em>',projectsIntro:'Selected projects, documented through on-site photography, film and clearly defined scopes.',featureDesc:'A K-POP competition program at the 2026 Shanghai Hanpungje festival, connecting Korean entertainment partners, participant activities, stage operations and video production.',workBeauty:'K-beauty market entry, creator collaboration and commerce pilot activities in China.',workB2B:'Supporting business discussions and local distributor connections for Korean consumer brands.',workInquiry:'Discuss a collaboration ↗',filmsTitle:'The energy of the event,<br><em>captured on film.</em>',filmsIntro:'Highlight films from K-POP NEXT STAGE at the 2026 Shanghai Hanpungje festival.',film1Title:'2026 K-POP NEXT STAGE / Highlight 01',film2Title:'2026 K-POP NEXT STAGE / Highlight 02',filmsMore:'More project photography ↗',galleryTitle:'Closer to the<br><em>real moments.</em>',galleryIntro:'Performances, audiences and brand activation, selected from original event footage.',gallerySource:'PHOTO SOURCE · 2026 SHANGHAI EVENT FILM',allPhotos:'Explore the case ↗',contactTitle:'Let’s build<br><em>what comes next.</em>',contactText:'Share your brand, target market and project needs. We will review where collaboration is possible.',contactHint:'Please include your company name, target market, scope of work and preferred timing.',copyEmail:'Copy email address ↗',caseHeroText:'A Shanghai stage where K-content and brands meet.',caseOverviewTitle:'A live experience,<br><em>and content beyond it.</em>',caseOverviewText:'In November 2026, K-POP NEXT STAGE was operated in connection with the Shanghai Hanpungje festival.',caseOverviewDesc:'The project coordinated Korean entertainment partners, local event operations, participant programs, stage activities, brand experiences and content filming. CoreGate Global contributed to business partnerships and on-site coordination.',caseRole:'Partner & event operations coordination',caseGalleryTitle:'A documentary view<br><em>of the whole event.</em>',caseGalleryIntro:'Performers, audiences, brand experiences and operational moments, drawn from actual footage.',caseFilmsTitle:'Two films.<br><em>One memorable stage.</em>',archiveAll:'Explore 36 photographs ↘',archive_stage_title:'Moments on stage.',archive_stage_sub:'The performances that brought K-POP NEXT STAGE to life.',archive_audience_title:'People in the crowd.',archive_audience_sub:'Scenes across the festival venue and its audience.',archive_people_title:'Made together.',archive_people_sub:'Group portraits, collaborators and brand experiences.',scope1:'Program & partner coordination',scope1Desc:'Coordination with Korean entertainment partners and local event collaborators.',scope2:'Brand experience',scope2Desc:'Supporting onsite experiential and promotional activity with participating brands.',scope3:'Event content archive',scope3Desc:'Documenting performances and the wider event for content planning and review.',scopeNote:'Project statements are limited to verified activities. Further advertising or secondary use requires rights clearance.',backHome:'Back to main website ↗'},
zh:{heroEyebrow:'中韩跨境商业与内容制作',heroTitle:'连接市场，<br><em>让项目真正落地。</em>',heroText:'从韩国品牌进入中国市场，到达人合作、直播电商及K文化活动，我们以现场执行连接市场、品牌与人。',aboutTitle:'合作不仅是连接，<br><em>更需要真正执行。</em>',aboutLead:'CoreGate Global 以中韩两地实务网络，连接品牌、市场、合作伙伴与内容资源。',aboutBody:'涵盖市场进入、渠道与买家洽谈、达人内容、直播电商及K文化活动的现场执行，按项目需求搭建合作方案。',aboutNote:'中韩市场、商业与内容合作',businessTitle:'面向品牌需求，<br><em>推进下一步业务。</em>',businessIntro:'不止于商务介绍，提供从方案、资源协调到现场运营的实务支持。',service1:'中国市场进入与渠道',service1Desc:'市场评估、商务条件、当地合作伙伴与买家拓展，线上线下渠道合作。',service2:'达人营销与短视频',service2Desc:'抖音、小红书、TikTok达人合作，以及本地化内容策划与制作。',service3:'直播电商运营',service3Desc:'商品和销售方案、主播与达人对接、直播及后续运营合作。',service4:'K文化内容与品牌活动',service4Desc:'K-POP节目、品牌体验、赞助合作及现场活动和影像制作。',projectsTitle:'通过真实画面，<br><em>展示项目现场。</em>',projectsIntro:'以照片、视频和明确的服务范围介绍实际参与的项目。',featureDesc:'2026上海韩风节K-POP竞演项目，涉及韩国娱乐合作、参赛活动、舞台执行与现场内容记录。',workBeauty:'韩国护肤品牌进入中国市场、达人合作及电商测试项目。',workB2B:'连接韩国消费品牌与中国当地买家及销售渠道的商业对接。',workInquiry:'咨询合作 ↗',filmsTitle:'感受活动现场，<br><em>观看精彩影像。</em>',filmsIntro:'2026上海韩风节K-POP NEXT STAGE活动精彩影像。',film1Title:'2026 K-POP NEXT STAGE 精彩视频 01',film2Title:'2026 K-POP NEXT STAGE 精彩视频 02',filmsMore:'查看更多项目照片 ↗',galleryTitle:'靠近现场，<br><em>记录精彩瞬间。</em>',galleryIntro:'从活动原始视频中精选舞台、观众及现场工作画面。',gallerySource:'图片来源 · 2026上海活动影像',allPhotos:'查看项目详情 ↗',contactTitle:'下一个项目，<br><em>期待与您同行。</em>',contactText:'欢迎介绍您的品牌、目标市场和项目需求，我们将评估可合作的范围。',contactHint:'来信请包含公司名称、目标市场、合作需求及预计时间。',copyEmail:'复制邮箱 ↗',caseHeroText:'K文化与品牌相遇的上海舞台。',caseOverviewTitle:'从现场舞台，<br><em>延伸为内容资产。</em>',caseOverviewText:'2026年11月，K-POP NEXT STAGE与上海韩风节合作举办。',caseOverviewDesc:'项目与韩国娱乐产业伙伴、当地执行团队合作，协调参赛者活动、舞台节目、品牌体验和视频拍摄。CoreGate Global参与商务合作与现场执行协调。',caseRole:'合作伙伴与活动执行协调',caseGalleryTitle:'用真实照片，<br><em>记录活动全过程。</em>',caseGalleryIntro:'精选活动原始视频中的参赛者、舞台、品牌体验和现场画面。',caseFilmsTitle:'两部影片，<br><em>一个精彩舞台。</em>',archiveAll:'浏览36张活动照片 ↘',archive_stage_title:'舞台上的精彩瞬间。',archive_stage_sub:'回顾K-POP NEXT STAGE现场的精彩表演。',archive_audience_title:'现场观众与活动空间。',archive_audience_sub:'从观众席到舞台，记录活动现场的氛围。',archive_people_title:'共同参与的现场。',archive_people_sub:'团队合影、活动嘉宾与品牌体验空间。',scope1:'合作伙伴与节目协调',scope1Desc:'与韩国娱乐业伙伴及中国当地合作方协调活动节目。',scope2:'品牌体验项目',scope2Desc:'协调参与品牌的现场体验与推广活动。',scope3:'现场影像记录',scope3Desc:'记录舞台表演与现场氛围，用于内容规划和回顾。',scopeNote:'项目介绍仅限已确认的活动范围。广告或二次使用需另行核实授权。',backHome:'返回首页 ↗'}};
const shared={en:{navAbout:'ABOUT',navServices:'BUSINESS',navProjects:'PROJECTS',navFilms:'FILMS',navContact:'CONTACT',headerInquire:'PROJECT INQUIRY ↗',heroWork:'OUR WORK',heroWatch:'WATCH THE HIGHLIGHTS',scroll:'SCROLL TO EXPLORE ↓',viewCase:'VIEW CASE STUDY',footerTag:'KOREA × CHINA / BUSINESS, COMMERCE & CONTENT'},zh:{navAbout:'关于我们',navServices:'业务范围',navProjects:'项目案例',navFilms:'精彩视频',navContact:'商务咨询',headerInquire:'合作咨询 ↗',heroWork:'查看案例',heroWatch:'观看视频',scroll:'下滑了解更多 ↓',viewCase:'查看项目详情',footerTag:'韩国 × 中国 / 商务 · 电商 · 内容'}};
const homeCopy = {
  "ko": {
    "heroTitle": "한국 브랜드의<br>중국 진출 파트너",
    "heroText": "중국 유통사·바이어 협의부터 도우인 라이브커머스와 현지 K-콘텐츠 행사 운영까지 지원합니다.",
    "heroWork": "사업 분야 보기 ↓",
    "headerInquire": "사업 문의 ↗",
    "showcaseCase": "상하이 한풍제",
    "showcasePlay": "영상 재생",
    "showcasePause": "영상 정지",
    "showcaseAllWork": "전체 프로젝트 ↗",
    "navAbout": "업무 범위",
    "navProjects": "프로젝트",
    "navFilms": "현장 영상",
    "navContact": "사업 문의",
    "inquiryTitle": "사업 문의",
    "inquiryDetail": "회사명과 제품 또는 서비스, 현재 진행 단계, 필요한 업무를 알려주세요. 희망 일정이 정해졌다면 함께 보내주세요.",
    "footerCompany": "회사 소개",
    "footerNetwork": "협력 네트워크",
    "footerPrivacy": "개인정보처리방침",
    "footerTerms": "이용약관",
    "categoryMarketMenu": "중국 시장 진입",
    "categoryDistributionMenu": "커머스·유통",
    "categoryCreatorsMenu": "콘텐츠·인플루언서",
    "categoryLiveMenu": "한·중 라이브커머스",
    "categoryEventsMenu": "K-콘텐츠·행사",
    "categoryEducationMenu": "교육·크리에이터 프로그램",
    "categoryBeautyMenu": "상하이 K뷰티 매장",
    "navBusinessMenu": "사업 분야",
    "homeBusinessGroupOne": "시장과 판매",
    "homeBusinessGroupTwo": "콘텐츠와 프로그램",
    "homeBeautyTitle": "상하이 K뷰티 체험 매장",
    "homeBeautySummary": "상하이 우캉루에 K뷰티 체험 매장을 준비하고 있습니다. 매장 체험, 자체 라이브커머스, 브랜드 온라인 운영을 연결할 계획입니다.",
    "homeBeautyLink": "매장 계획 보기 ↗",
    "homeBeautyCaption": "BEAUTY TIDE 매장 콘셉트 이미지",
    "navBeauty": "상하이 매장",
    "navMarket": "중국 진출",
    "navDistribution": "유통",
    "navCreators": "크리에이터",
    "navLive": "라이브커머스",
    "navEvents": "문화·행사",
    "navEducation": "교육",
    "footerOfficeAddress": "서울 마포구 월드컵로 196 B105층 C51호",
    "footerCompanyHeading": "회사",
    "footerPolicyHeading": "정책"
  },
  "en": {
    "heroTitle": "Your partner for<br>China market entry",
    "heroText": "We support distributor and buyer discussions in China, Douyin livestreams, and on-site K-content events.",
    "heroWork": "Explore business areas ↓",
    "headerInquire": "Business inquiry ↗",
    "showcaseCase": "Shanghai Hanpungje",
    "showcasePlay": "Play video",
    "showcasePause": "Pause video",
    "showcaseAllWork": "All projects ↗",
    "navAbout": "What we do",
    "navProjects": "Projects",
    "navFilms": "Event film",
    "navContact": "Contact",
    "inquiryTitle": "Business inquiries",
    "inquiryDetail": "Tell us your company name, product or service, project stage, and the support you need. Include your preferred timing if you have one.",
    "footerCompany": "Company",
    "footerNetwork": "Partner network",
    "footerPrivacy": "Privacy policy",
    "footerTerms": "Terms",
    "categoryMarketMenu": "China market entry",
    "categoryDistributionMenu": "Commerce & distribution",
    "categoryCreatorsMenu": "Content & creators",
    "categoryLiveMenu": "Korea–China live commerce",
    "categoryEventsMenu": "K-content & events",
    "categoryEducationMenu": "Education & creator programs",
    "categoryBeautyMenu": "Shanghai K-beauty store",
    "navBusinessMenu": "Business areas",
    "homeBusinessGroupOne": "Market and sales",
    "homeBusinessGroupTwo": "Content and programs",
    "homeBeautyTitle": "Shanghai K-beauty experience store",
    "homeBeautySummary": "We are planning a K-beauty experience store on Shanghai’s Wukang Road, connecting in-store discovery with livestreams and online operations for brands.",
    "homeBeautyLink": "Explore the store plan ↗",
    "homeBeautyCaption": "BEAUTY TIDE store concept rendering",
    "navBeauty": "Shanghai store",
    "navMarket": "China entry",
    "navDistribution": "Distribution",
    "navCreators": "Creators",
    "navLive": "Live commerce",
    "navEvents": "Events",
    "navEducation": "Education",
    "footerOfficeAddress": "B105-C51, 196 World Cup-ro, Mapo-gu, Seoul",
    "footerCompanyHeading": "Company",
    "footerPolicyHeading": "Policies"
  },
  "zh": {
    "heroTitle": "韩国品牌的<br>中国市场合作伙伴",
    "heroText": "我们协助韩国品牌与中国经销商及买家洽谈，并支持抖音直播电商和K文化活动的现场执行。",
    "heroWork": "查看业务领域 ↓",
    "headerInquire": "商务咨询 ↗",
    "showcaseCase": "上海韩风节",
    "showcasePlay": "播放视频",
    "showcasePause": "暂停视频",
    "showcaseAllWork": "全部项目 ↗",
    "navAbout": "服务范围",
    "navProjects": "项目案例",
    "navFilms": "现场视频",
    "navContact": "商务咨询",
    "inquiryTitle": "商务咨询",
    "inquiryDetail": "请告知公司名称、产品或服务、项目目前进展及所需支持。如已确定计划日期，也请一并提供。",
    "footerCompany": "公司介绍",
    "footerNetwork": "合作网络",
    "footerPrivacy": "隐私政策",
    "footerTerms": "使用条款",
    "categoryMarketMenu": "中国市场进入",
    "categoryDistributionMenu": "商业与流通",
    "categoryCreatorsMenu": "内容与达人",
    "categoryLiveMenu": "中韩直播电商",
    "categoryEventsMenu": "K内容与活动",
    "categoryEducationMenu": "教育与创作者项目",
    "categoryBeautyMenu": "上海K美妆门店",
    "navBusinessMenu": "业务领域",
    "homeBusinessGroupOne": "市场与销售",
    "homeBusinessGroupTwo": "内容与项目",
    "homeBeautyTitle": "上海K美妆体验店",
    "homeBeautySummary": "我们计划在上海武康路开设K美妆体验店，将门店体验、自营直播与品牌线上运营相结合。",
    "homeBeautyLink": "查看门店计划 ↗",
    "homeBeautyCaption": "BEAUTY TIDE门店概念效果图",
    "navBeauty": "上海门店",
    "navMarket": "中国市场",
    "navDistribution": "流通",
    "navCreators": "达人合作",
    "navLive": "直播电商",
    "navEvents": "文化活动",
    "navEducation": "实务教育",
    "footerOfficeAddress": "韩国首尔麻浦区世界杯路196号 B105-C51",
    "footerCompanyHeading": "公司",
    "footerPolicyHeading": "政策"
  }
};
if (page === 'home') {
  Object.assign(dict.ko, homeCopy.ko);
  Object.assign(dict.en, homeCopy.en);
  Object.assign(dict.zh, homeCopy.zh);
}
const showcaseVideo = document.getElementById('showcase-video');
const motionButton = document.querySelector('.showcase-motion');
if (showcaseVideo && motionButton) {
  const playLabel = motionButton.querySelector('[data-motion-play]');
  const pauseLabel = motionButton.querySelector('[data-motion-pause]');
  function updateMotionButton() {
    playLabel.hidden = !showcaseVideo.paused;
    pauseLabel.hidden = showcaseVideo.paused;
  }
  function playShowcase() {
    showcaseVideo.play().catch(updateMotionButton);
  }
  motionButton.hidden = false;
  motionButton.addEventListener('click', () => {
    if (showcaseVideo.paused) playShowcase();
    else showcaseVideo.pause();
  });
  showcaseVideo.addEventListener('play', updateMotionButton);
  showcaseVideo.addEventListener('pause', updateMotionButton);
  showcaseVideo.addEventListener('error', () => {
    showcaseVideo.hidden = true;
    motionButton.hidden = true;
  });
  showcaseVideo.muted = true;
  updateMotionButton();
  playShowcase();
}
function setLang(lang){let d={...dict.ko,...(shared[lang]||{}),...(dict[lang]||{})};document.documentElement.lang=lang==='zh'?'zh-CN':lang;document.querySelectorAll('[data-i18n]').forEach(el=>{let v=d[el.dataset.i18n];if(v)el.textContent=v});document.querySelectorAll('[data-i18n-html]').forEach(el=>{let v=d[el.dataset.i18nHtml];if(v)el.innerHTML=v});document.querySelectorAll('[data-lang]').forEach(b=>{b.classList.toggle('on',b.dataset.lang===lang);b.setAttribute('aria-pressed',b.dataset.lang===lang?'true':'false')});try{localStorage.setItem('coregate-lang',lang)}catch(e){}}
let saved='ko';try{saved=localStorage.getItem('coregate-lang')||'ko'}catch(e){}if(!dict[saved])saved='ko';setLang(saved);document.querySelectorAll('[data-lang]').forEach(btn=>btn.addEventListener('click',()=>setLang(btn.dataset.lang)));
const header=document.getElementById('header');function handleScroll(){header?.classList.toggle('scrolled',window.scrollY>26)}window.addEventListener('scroll',handleScroll,{passive:true});handleScroll();const menuBtn=document.getElementById('menu-btn');const menu=document.getElementById('mobile-nav');menuBtn?.addEventListener('click',()=>{const next=menu.hidden;menu.hidden=!next;menuBtn.setAttribute('aria-expanded',String(next))});menu?.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{menu.hidden=true;menuBtn?.setAttribute('aria-expanded','false')}));
const filmModal=document.getElementById('film-modal');const filmVideo=document.getElementById('modal-video');const notice=document.getElementById('video-notice');const filmLabel=document.getElementById('modal-label');const videoBase=page==='case'?'../assets/cg-video/':'assets/cg-video/';const files={1:'event-highlight-01-1080p.mp4',2:'event-highlight-02-1080p.mp4'};let activeFilm=0;
function showNotice(){notice.textContent='선택한 영상 파일이 아직 연결되지 않았습니다. 해당 영상 원본을 assets/video 폴더에 추가하면 재생됩니다.';notice.hidden=false;filmVideo.style.visibility='hidden'}
function closeFilm(){filmVideo.pause();filmVideo.removeAttribute('src');filmVideo.load();filmModal.hidden=true;document.body.classList.remove('modal-open')}
function openFilm(n){activeFilm=n;filmLabel.textContent='2026 K-POP NEXT STAGE / FILM '+String(n).padStart(2,'0');notice.hidden=true;filmVideo.style.visibility='visible';filmModal.hidden=false;document.body.classList.add('modal-open');filmVideo.src=videoBase+files[n];filmVideo.load();const p=filmVideo.play();if(p?.catch){p.catch(()=>{if(filmVideo.error)showNotice()})}}
filmVideo?.addEventListener('error',()=>{if(activeFilm)showNotice()});filmVideo?.addEventListener('loadedmetadata',()=>{let el=document.getElementById('duration-'+activeFilm);if(el&&isFinite(filmVideo.duration)){const m=Math.floor(filmVideo.duration/60),s=Math.floor(filmVideo.duration%60);el.textContent=String(m).padStart(2,'0')+':'+String(s).padStart(2,'0')}});
document.querySelectorAll('[data-film]').forEach(btn=>btn.addEventListener('click',()=>openFilm(Number(btn.dataset.film))));filmModal?.querySelector('.modal-close')?.addEventListener('click',closeFilm);filmModal?.addEventListener('click',e=>{if(e.target===filmModal)closeFilm()});
const photoModal=document.getElementById('photo-modal');const photoImg=document.getElementById('photo-modal-image');const photoButtons=Array.from(document.querySelectorAll('[data-img]'));const photoNumber=document.getElementById('gallery-number');const photoCaption=document.getElementById('gallery-caption');let photoIndex=0;
function photoAt(index){if(!photoImg||!photoButtons.length)return;photoIndex=(index+photoButtons.length)%photoButtons.length;const btn=photoButtons[photoIndex];photoImg.src=btn.dataset.img;photoImg.alt=btn.querySelector('img')?.alt||'행사 사진';if(photoNumber)photoNumber.textContent=String(photoIndex+1).padStart(2,'0')+' / '+photoButtons.length;if(photoCaption)photoCaption.textContent=btn.dataset.photoLabel||photoImg.alt;}
photoButtons.forEach((btn,i)=>btn.addEventListener('click',()=>{photoAt(i);photoModal.hidden=false;document.body.classList.add('modal-open')}));
function closePhoto(){if(photoModal)photoModal.hidden=true;document.body.classList.remove('modal-open')}
photoModal?.querySelector('.modal-close')?.addEventListener('click',closePhoto);photoModal?.addEventListener('click',e=>{if(e.target===photoModal)closePhoto()});
document.getElementById('gallery-prev')?.addEventListener('click',()=>photoAt(photoIndex-1));document.getElementById('gallery-next')?.addEventListener('click',()=>photoAt(photoIndex+1));
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(filmModal&&!filmModal.hidden)closeFilm();if(photoModal&&!photoModal.hidden)closePhoto()}if(photoModal&&!photoModal.hidden){if(e.key==='ArrowLeft')photoAt(photoIndex-1);if(e.key==='ArrowRight')photoAt(photoIndex+1)}});
document.getElementById('copy-email')?.addEventListener('click',async e=>{const btn=e.currentTarget;try{await navigator.clipboard.writeText('zesia@coregateglobal.com');btn.textContent='복사되었습니다 ✓';setTimeout(()=>{btn.textContent=dict[document.documentElement.lang==='zh-CN'?'zh':document.documentElement.lang]?.copyEmail||dict.ko.copyEmail},1800)}catch(_){btn.textContent='zesia@coregateglobal.com'}});
})();
