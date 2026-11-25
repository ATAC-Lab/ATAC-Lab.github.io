// 공통 정보: 연락처, 메뉴, 연구주제. 여기만 고치면 모든 페이지에 반영됩니다.
window.LAB = {
  nameKo: "응용독성·분석화학 실험실",
  nameEn: "Applied Toxicology and Analytical Chemistry Lab.",
  dept: "경북대학교 농업생명과학대학 응용생명과학부",
  address: "대구광역시 북구 대학로 80 경북대학교 농업생명과학대학 1호관 207호",
  tel: "053-950-5715",
  email: "kn1188@knu.ac.kr",
  scholar: "https://scholar.google.com/citations?user=t1KDNnUAAAAJ",
  researchgate: "https://www.researchgate.net/profile/Kyeongnam-Kim"
};

window.TOPICS = [
  {no:"01", id:"r1", label:"Fumigation · Quarantine", img:"assets/img/research1_fumigation.jpg", ko:"식물검역과 친환경 훈증 기술", en:"Eco-friendly fumigation for plant quarantine",
   status:"Previous · Ongoing",
   short:"메틸브로마이드(MB), 포스핀(PH3), 에틸포메이트(EF)를 중심으로 해충은 효과적으로 방제하고 작물 피해는 줄이는 훈증 기술을 연구합니다.",
   long:"수출입 농산물과 시설 재배 환경에서는 검역 해충을 빠르고 확실하게 방제하는 기술이 필요합니다. 우리는 메틸브로마이드를 대체할 수 있는 포스핀과 에틸포메이트 등 훈증제의 농도, 처리 시간, 온도 조건과 방제 효과를 평가합니다. 동시에 작물과 농산물에 생길 수 있는 약해와 잔류 문제를 확인해, 현장에서 쓸 수 있는 안전하고 효과적인 처리 조건을 제시하는 것을 목표로 합니다.",
   tags:["Methyl bromide","Phosphine","Ethyl formate","Phytosanitary"],
   papers:[59,58,56,55,54,50,48,47,43,39,35,31,29,17]},
  {no:"02", id:"r2", label:"Multi-omics · Mechanism", img:"assets/img/research2_toxicology.jpg", pos:"50% 58%", ko:"Multi-Omics 기반 독성기작 연구", en:"Multi-omics-based mechanisms of toxic action",
   status:"Previous · Ongoing",
   short:"훈증제가 해충은 죽이고 식물은 살리는 선택적 독성의 원리를 멀티오믹스 분석으로 규명하고, 이를 바탕으로 방제 효과는 높이고 약해는 줄이는 해결책을 제시합니다.",
   long:"식물검역용 훈증제는 농산물에 숨은 해충은 확실히 죽이면서, 함께 처리되는 식물과 농산물에는 피해를 주지 않아야 합니다. 우리는 이 선택적 독성의 원리를 이해하기 위해 전사체·단백체·대사체 등 멀티오믹스 분석으로 훈증제가 해충과 식물에 작용하는 기작을 비교해 왔습니다. 포스핀 저항성 해충의 에너지 대사와 표피 변화, 메틸브로마이드와 포스핀에 의한 식물 약해의 산화 스트레스·저산소 반응 기작을 밝혔고, 이를 바탕으로 약해 경감 물질 처리와 혼합 훈증처럼 해충 방제 효과는 높이고 약해는 줄이는 해결책을 제시해 왔습니다. 이처럼 우리는 다양한 유기화합물이 생물에 미치는 독성 영향을 전사체, 단백체, 대사체 등 오믹스(omics) 분석으로 규명하고, 이렇게 이해한 기작을 현장과 실생활에서 활용할 수 있는 기술로 연결하는 연구를 수행합니다.",
   tags:["Multi-omics","Transcriptomics","Proteomics","Metabolomics","Phytotoxicity","Resistance"],
   papers:[57,45,36,35,29,28,23,16,11,20,42,41,40,38,32,30,27,26,24,21,12,10]},
  {no:"03", id:"r3", label:"Instrumental Analysis", img:"assets/img/research3_analysis.jpg", ko:"농업·환경 시료의 기기분석", en:"Instrumental analysis of agricultural and environmental samples",
   status:"Previous · Expanding",
   short:"GC-MS, LC-MS/MS 등 분석기기로 농산물·환경 시료 속 PFAS 등 잔류성 오염물질과 독소부터 천연물·화장품·식품의 유효성분과 VOC까지 분석합니다.",
   long:"농업과 환경 문제를 해결하려면 시료 안에 어떤 물질이 얼마나 있는지를 정확하게 측정해야 합니다. 우리는 PAHs, PCBs, POPs, 과불화화합물(PFAS) 같은 환경오염물질과 마이크로시스틴 등 시아노독소, 곰팡이독소를 대상으로 한 분석 연구를 수행해 왔습니다. 환경오염물질뿐 아니라 천연물, 화장품, 식품에 들어 있는 유효성분을 정량하고, 향과 품질에 관련된 휘발성유기화합물(VOC) 프로파일도 분석합니다. GC-ECD, GC-MS, GC-MS/MS, LC-MS/MS 등을 활용해 다양한 시료의 전처리와 단성분·다성분 분석법을 개발하고 적용하며, 수계 미세플라스틱 모니터링 연구도 이 분야에 포함합니다.",
   tags:["GC-MS/MS","LC-MS/MS","PFAS","POPs","Mycotoxins","Natural products","Bioactive compounds","VOC profiling"],
   papers:[53,51,49,46,37,25,20,19,18,10,5,4]},
  {no:"04", id:"r4", label:"VOCs · AI Diagnostics", img:"assets/img/research4_voc_ai.jpg", pos:"50% 30%", ko:"VOC·AI 기반 생물학적 위해요소 신속 진단", en:"VOC- and AI-based rapid diagnostics for plant health and food safety",
   status:"Future",
   short:"병해충과 미생물이 만드는 냄새 신호(VOC)를 비색 센서, 스마트폰 이미지, AI로 읽어 식물 병해충부터 식품 속 살모넬라균·곰팡이, 바이러스 감염까지 빠르게 진단하는 기술을 개발합니다.",
   long:"병해충의 공격을 받은 식물, 세균이나 곰팡이에 오염된 식품, 바이러스에 감염된 생물은 정상과 다른 휘발성유기화합물(VOC)을 방출합니다. 우리는 GC-MS 등 기기분석으로 이러한 진단 표지 VOC를 찾아내고, 비색 VOC 센서와 스마트폰 이미징, AI 분석을 결합해 현장에서 빠르고 간편하게 쓸 수 있는 진단 기술을 개발합니다. 식물 병해충의 조기 진단에서 출발해 살모넬라균 등 식중독균, 곰팡이 같은 식품안전 관련 미생물, 바이러스 감염 진단까지 적용 범위를 넓혀 가고자 합니다.",
   tags:["VOCs","Colorimetric sensor","Smartphone imaging","AI","Plant pests","Food safety","Pathogen detection"],
   papers:[]}
];

// 특허 목록 (KIPRIS 조회 2026-11-06). status: registered / pending
window.PATENTS = [
  {status:"registered", ko:"규산 염 화합물에 의한 농업용 재배 작물 약해 저감 방법 및 약해 경감용 조성물", en:"Method for reducing phytotoxicity and composition for reducing phytotoxicity to agricultural crops by silicate compounds",
   reg:"10-3026704", regDate:"2026.09.28", app:"10-2023-0173464", appDate:"2023.12.04", applicant:"경북대학교 산학협력단", inventors:"이성은, 김경남, 김채은"},
  {status:"registered", ko:"에틸포메이트에 의한 농업용 재배 작물 약해 저감방법 및 농업용 재배 작물 보호제", en:"",
   reg:"10-3004189", regDate:"2026.08.10", app:"10-2022-0182608", appDate:"2022.12.23", applicant:"바이루트(주)", inventors:"이성은, 김경남, 김채은, 김유림"},
  {status:"registered", ko:"에틸포메이트에 의한 수입 묘목류 약해 저감방법 및 검역해충 훈증방제용 조성물", en:"A method for reducing the weakening of imported seedlings by ethyl formate and a composition for fumigation control of quarantine pests",
   reg:"10-2811356", regDate:"2025.05.19", app:"10-2023-0036574", appDate:"2023.03.21", applicant:"경북대학교 산학협력단, 대한민국(농림축산검역본부)", inventors:"이성은, 김경남, 김채은, 김준란"},
  {status:"registered", ko:"메틸브로마이드에 의한 식물약해 저감방법", en:"Method for reducing phytotoxicity of plant by methyl bromide",
   reg:"10-2801949", regDate:"2025.04.24", app:"10-2022-0055032", appDate:"2022.05.03", applicant:"경북대학교 산학협력단, 대한민국(농림축산검역본부)", inventors:"이성은, 김경남, 김채은, 김준란, 김봉수, 유진성"},
  {status:"registered", ko:"포스핀 저항성 해충 진단용 바이오마커", en:"Biomarkers for diagnosing phosphine resistance-induced insects",
   reg:"10-2240047", regDate:"2021.04.08", app:"10-2018-0129775", appDate:"2018.10.29", applicant:"경북대학교 산학협력단", inventors:"이성은, 김경남"},
  {status:"registered", ko:"왁스 에스테르를 유효성분으로 포함하는 엔도설판 잔류 여부 판단용 또는 엔도설판 독성 확인용 바이오마커 조성물 및 이의 용도", en:"Biomarker composition for discriminating remaining endosulfan or determining toxicity of endosulfan comprising wax ester, and use thereof",
   reg:"10-2225307", regDate:"2021.03.03", app:"10-2017-0135900", appDate:"2017.10.19", applicant:"경북대학교 산학협력단", inventors:"이성은, 김경남, 전황주"},
  {status:"pending", ko:"smc3 및 tim10b를 포함하는 12종의 단백질 또는 이를 코딩하는 유전자를 포함하는 포스핀 저항성 해충 진단용 바이오마커 조성물", en:"Biomarker composition for diagnosing phosphine-resistant pests comprising 12 proteins including smc3 and tim10b",
   pub:"10-2025-0135963", pubDate:"2025.09.16", app:"10-2024-0032315", appDate:"2024.03.07", applicant:"경북대학교 산학협력단, 대한민국(농림축산검역본부)", inventors:"이성은, 김경남, 김동현, 김준란"}
];

// 구성원 목록 (04_구성원.md). 사진은 assets/img 에 넣고 파일명만 적으면 됩니다.
window.MEMBERS = [
  {group:"Postdoctoral Researcher", ko:"간밧 다리마 박사", en:"Dr. Dariimaa Ganbat", degree:"이학박사 (Ph.D.)", role:"Postdoctoral Researcher", since:"2026.11",
   email:"dariim91@knu.ac.kr", photo:"postdoc1.jpg", researchgate:"https://www.researchgate.net/profile/Dariimaa-Ganbat-3",
   topics:["미생물학","유전체 분석","미생물 분류학","식물병원성 미생물 방제"]},
  {group:"Undergraduate Research Students", id:"hyeyeon", ko:"최혜연", en:"Hyeyeon Choi", role:"Undergraduate Researcher", since:"2026.11",
   email:"hychoi@knu.ac.kr", photo:"ug1.jpg", topics:["2025년 환경생명화학전공 입학"]}
];

// Board > Notice 목록 (08_소식기록.md). 최신이 위로. album: 연결된 사진첩 id
window.NOTICES = [
  {id:"n6", d:"2026-11", tag:"구성원", t:"최혜연 학부연구생 합류", body:"최혜연 학생이 학부연구생으로 ATAC Lab에 합류했습니다", link:"members.html#hyeyeon"},
  {id:"n5", d:"2026.11.06", tag:"공지", t:"ATAC Lab 구성원 연구 공간 공사 완료",
   body:"실험실 구성원들이 연구하고 지내게 될 공간의 공사가 완료되었습니다. 개인 책상과 수납장이 갖춰진 새 공간에서 구성원들이 함께 연구하게 됩니다. 사진은 Photos에서 볼 수 있습니다.",
   album:"a1"},
  {id:"n4", d:"2026.11", tag:"구성원", t:"간밧 다리마 박사후연구원 합류", body:"간밧 다리마 박사(이학박사)가 박사후연구원으로 ATAC Lab에 합류했습니다.", link:"members.html"},
  {id:"n3", d:"2026", tag:"논문", t:"포스핀 저항성 연구, Pesticide Biochemistry and Physiology 게재", body:"Gene-swapped lines reveal quantitative contributions of mitochondrial and nuclear mutations to phosphine resistance in Tribolium castaneum (Pesticide Biochemistry and Physiology 217, 106840).", link:"publications.html"},
  {id:"n2", d:"2026.09", tag:"공지", t:"김경남 교수, 경북대학교 응용생명과학부 조교수 부임 · ATAC Lab 시작", body:"김경남 교수가 경북대학교 응용생명과학부 조교수로 부임하여 응용독성·분석화학 실험실(ATAC Lab)을 시작했습니다.", link:"professor.html"},
  {id:"n1", d:"상시", tag:"모집", pin:true, t:"학부연구생 및 석사·박사과정 대학원생 모집", body:"함께 연구할 학부연구생, 석사·박사과정 학생을 모집합니다. 자세한 내용은 Join us를 확인해 주세요.", link:"join.html"}
];
// 메인 화면용 (고정 공지 먼저)
window.NEWS = NOTICES.filter(function(n){return n.pin;}).concat(NOTICES.filter(function(n){return !n.pin;})).map(function(n){
  return {d:n.d, chip:n.pin?"모집중":"", t:(n.pin?"":"["+n.tag+"] ")+n.t, href:"notice.html#"+n.id};
});

// Board > Photos 사진첩. notice: 연결된 공지 id
window.ALBUMS = [
  {id:"a1", d:"2026.11.06", t:"구성원 연구 공간 공사 완료", notice:"n5",
   photos:["assets/img/board/2026-11_labspace_1.jpg","assets/img/board/2026-11_labspace_2.jpg"],
   captions:["책상이 마주 놓인 구성원 공간","오크 수납장과 실험실 쪽 유리창"]}
];

(function(){
  var page = (location.pathname.split("/").pop() || "index.html");
  var nav = [
    {href:"index.html", label:"Home"},
    {href:"research.html", label:"Research", sub: window.TOPICS.map(function(t){return {href:"research.html#"+t.id, label:t.ko};})},
    {href:"instruments.html", label:"Instruments"},
    {href:"professor.html", label:"People", sub:[{href:"professor.html",label:"Professor"},{href:"members.html",label:"Members"}]},
    {href:"publications.html", label:"Publications", sub:[{href:"publications.html",label:"Papers"},{href:"patents.html",label:"Patents"}]},
    {href:"notice.html", label:"Board", sub:[{href:"notice.html",label:"Notice"},{href:"photos.html",label:"Photos"},{href:"join.html",label:"Join us"}]}
  ];
  var peoplePages = ["professor.html","members.html"];
  var publicationPages = ["publications.html","patents.html"];
  var boardPages = ["notice.html","photos.html","join.html"];
  var instrumentPage = page==="instruments.html";
  function isActive(item){ return (item.href===page && !(item.label==="Research" && instrumentPage)) || (item.label==="Instruments" && instrumentPage) || (item.label==="People" && peoplePages.indexOf(page)>-1) || (item.label==="Publications" && publicationPages.indexOf(page)>-1) || (item.label==="Board" && boardPages.indexOf(page)>-1); }

  var side = document.getElementById("sidebar");
  if (side) {
    var h = '<a class="brand" href="index.html"><img class="knu" src="assets/img/knu_logo_white.png" alt="경북대학교">'
      + '<span class="brand-en">Applied Toxicology &amp; Analytical Chemistry Lab</span><span class="brand-ko">응용독성·분석화학 실험실</span></a>'
      + '<button class="menu-btn" aria-label="메뉴 열기" onclick="document.body.classList.toggle(\'nav-open\')">MENU</button>'
      + '<nav><div class="util"><a href="index.html">HOME</a><a href="mailto:'+LAB.email+'">CONTACT</a></div><ul>';
    nav.forEach(function(n){
      h += '<li class="'+(isActive(n)?'active':'')+'"><a href="'+n.href+'">'+n.label+'</a>';
      if (n.sub) { h += '<ul class="sub">'; n.sub.forEach(function(s){ h += '<li'+(s.href===page?' class="active"':'')+'><a href="'+s.href+'">'+s.label+'</a></li>'; }); h += '</ul>'; }
      h += '</li>';
    });
    h += '</ul></nav><div class="side-foot"><a href="join.html" class="side-join">학생 모집 중 &rarr;</a></div>';
    side.innerHTML = h;
  }
  var foot = document.getElementById("footer");
  if (foot) {
    foot.innerHTML = '<div class="f-text"><div><strong>ATAC Lab</strong> · '+LAB.nameKo+'</div>'
      + '<div>'+LAB.address+'</div>'
      + '<div>Tel. '+LAB.tel+' · Mail. <a href="mailto:'+LAB.email+'">'+LAB.email+'</a> · <a href="'+LAB.scholar+'" target="_blank" rel="noopener">Google Scholar</a> · <a href="'+LAB.researchgate+'" target="_blank" rel="noopener">ResearchGate</a></div>'
      + '<div class="copy">Copyright © ATAC Lab, Kyungpook National University. All rights reserved.</div></div>'
      + '<a class="f-logo" href="https://www.knu.ac.kr" target="_blank" rel="noopener"><img src="assets/img/knu_logo.png" alt="경북대학교 Kyungpook National University" onerror="this.parentNode.remove()"></a>';
  }
})();

// 논문 한 편을 HTML로
window.paperHTML = function(p){
  var authors = p.a.replace(/\bK Kim\b|\bKN Kim\b/g, '<b>$&</b>');
  return '<li class="paper'+(p.star?' star':'')+'"><span class="p-year">'+p.y+'</span><div>'
    + '<div class="p-title">'+p.t+(p.star?' <em class="badge">대표</em>':'')+'</div>'
    + '<div class="p-auth">'+authors+'</div><div class="p-jour">'+p.j+'</div></div></li>';
};
window.papersById = function(ids){
  return ids.map(function(id){ return (window.PAPERS||[]).filter(function(p){return p.id===id;})[0]; }).filter(Boolean);
};

// 크로마토그램 피크 SVG (로고 컬러)
window.peaksSVG = function(){
  var peaks = [[8,.62,"#5fd3a0"],[15,.92,"#f28c76"],[22,.5,"#5fd3a0"],[30,.78,"#6fa8dc"],[39,.22,"#7c2a2a"],[45,.4,"#7c2a2a"],[51,.28,"#7c2a2a"],[59,.55,"#E60000"],[66,.18,"#7c2a2a"],[72,.36,"#7c2a2a"],[80,.66,"#E60000"],[87,.26,"#7c2a2a"],[94,.42,"#7c2a2a"]];
  var s = '<svg viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">';
  peaks.forEach(function(k,i){
    var x=k[0], hgt=k[1]*36, w=2.6;
    s += '<path class="pk" style="animation-delay:'+(i*0.08)+'s" fill="'+k[2]+'" d="M'+(x-w*1.6)+' 40 C '+(x-w*0.8)+' 40, '+(x-w*0.5)+' '+(40-hgt)+', '+x+' '+(40-hgt)+' C '+(x+w*0.5)+' '+(40-hgt)+', '+(x+w*0.8)+' 40, '+(x+w*1.6)+' 40 Z"/>';
  });
  return s + '<line x1="0" y1="39.8" x2="100" y2="39.8" stroke="#555" stroke-width=".3"/></svg>';
};
