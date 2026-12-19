(() => {
  const START = new Date(2025, 11, 20);

  const days = [
    { d: "2025-12-20", place: "카페", t: "우리가 시작된 날", c: "2025년 12월 20일, 우리가 사귀기 시작한 날이야. 카페에서 아이패드로 피카츄를 그리던 인기. 이날부터 우리의 1년이 시작됐어 💕", ph: [400, 401] },
    { d: "2026-01-10", place: "스튜디오", t: "내 생일, 첫 기념사진", c: "내 생일날 찍은 우리의 첫 기념사진! 혜빵뽕이 예약해준 곳이었지. 아직은 어색어색한 우리 둘이 너무 귀여워.", ph: [200, 2, 201, 3, 202, 203, 5, 204, 205, 7, 206 ] },
    { d: "2026-02-22", place: "인천 호구포", t: "호구포 우리집에서", c: "기절하듯 누워 있던 우리 ㅋㅋ 이때부터 계속 딱 붙어 있게 됐어. 완전 좋아찌롱 🫶", ph: [10, 12, 208 ] },
    { d: "2026-03-08", place: "호구포 → 지하철", t: "지하철 데려다주던 길", c: "호구포 살 때는 내가 맨날 혜빵이를 지하철까지 데려다줬던 게 기억나. 배곧으로 이사 간 뒤로는 버스로 바뀌었지만, 그 길도 너랑 함께라 좋았어.", ph: [209, 210, 15, 211, 212, 18, 214, 215 ], v: "d0308" },
    { d: "2026-03-21", place: "부평", t: "관우 형 결혼식 가던 날", c: "결혼식은 못 봤지만(ㅋㅋ) 같이 부평에 갔던 날. 근처 마트에서 모자도 써보고 신나게 놀았어.", ph: [216, 21, 217, 218, 219, 23, 221, 222, 25 ] },
    { d: "2026-04-04", place: "시흥 프리미엄 아울렛", t: "인조 벚꽃 앞에서", c: "슬슬 벚꽃이 피던 때, 아울렛 인조 벚꽃 앞에서 찍은 사진이야. 구경하다 한식집에서 맛있게 먹는 혜빵이도 찰칵! 진짜든 가짜든 너랑 있으면 다 봄이었어 🌸", ph: [28, 223, 224, 225, 226, 227, 32, 228, 229 ] },
    { d: "2026-04-10", place: "잠실 롯데월드", t: "교복 입고 롯데월드", c: "이뿌니랑 놀러 가서 더 기억에 남아. 우리 체력 진짜 좋아서 놀이기구 다 타고 온 날!!", ph: [230, 34, 36, 231, 232, 233, 38, 234, 235, 39, 236 ], v: "d0410" },
    { d: "2026-04-11", place: "잠실", t: "잠실에서 하루 자고", c: "롯데월드 다음 날, 카페 가서 한 컷 찍은 날이야.", ph: [40, 237 ] },
    { d: "2026-05-16", place: "잠실", t: "그로구랑 같이 찰칵", c: "만달로리안에 나오는 그로구 앞에서 찰칵! 이 영화도 이뿌니랑 재밌게 봤지 ㅎㅎ", ph: [238, 49, 239, 51, 240, 241, 242 ] },
    { d: "2026-05-22", place: "사당", t: "사당에서 우리 집 오는 날", c: "항상 사당에서 잉기 집으로 오는 날이면 이 구도로 찍었어 ㅎㅎ 같이 밥 먹고, 얼굴 맞대고 셀카 찍고. 별거 아닌 하루인데 이런 날이 제일 소중해.", ph: [243, 244, 245, 246, 247, 54, 248] },
    { d: "2026-05-24", place: "한강", t: "한강 데이트", c: "분위기 완전 좋았던 한강! 식당에서 맛있는 저녁도 먹고, 해 지는 강가를 같이 걸었어. 이뿌니랑 가서 더 좋았어.", ph: [250, 252, 253, 56, 254, 255, 58, 256, 60 ] },
    { d: "2026-05-30", place: "배곧 생명공원", t: "처음 가본 생명공원", c: "배곧 생명공원은 처음 가봤는데 너무 좋았어. 다음에 또 가보자!", ph: [257, 258, 259, 64, 261 ] },
    { d: "2026-06-04", dl: "6.4 – 6.5", place: "강릉", t: "혜빵이랑 첫 국내 여행, 강릉", c: "우리의 첫 국내 여행이었어. 강릉 완전 좋았어!! 난 개인적으로 부산보다 강릉이 더 좋았는데, 우리 또 가자 🌊", ph: [262, 65, 263, 67, 264, 70, 265, 266, 267, 268, 71, 269, 270, 271, 74, 272, 75, 273, 76 ], v: "d0605" },
    { d: "2026-06-13", place: "수원 스타필드", t: "스타필드 하루", c: "계속 걷다가 녹아서 노티드에 들어갔던 날. 이뿌니의 전공자 모먼트도 볼 수 있었어 🎨", ph: [274, 275, 276, 277, 78, 278, 279, 280, 80 ] },
    { d: "2026-06-21", place: "서울", t: "노들섬? 서울숲?", c: "노들섬 같기도 하고 서울숲 같기도 한데… 어디였든 푸른 잔디 위를 같이 걷고, 사진 전시도 구경하고, 느긋하게 쉬었던 하루였어.", ph: [281, 282, 283, 284, 285, 286, 287, 84 ], v: "d0621" },
    { d: "2026-06-27", place: "시흥 웨이브파크", t: "웨이브파크 놀러 간 날", c: "구명조끼 입고 신나게 물놀이하고, 맛있는 것도 먹고 정말 재밌었어! 다음에 또 가자 🏊", ph: [288, 87, 289, 290, 291, 292, 89, 293, 91, 294 ] },
    { d: "2026-07-05", place: "남산타워", t: "남산타워 아래서", c: "비가 엄청 많이 와서 다 젖었지만, 네가 옆에 있어서 오히려 행복했던 하루야 ☔ 남산타워 아래서 웃던 우리.", ph: [92, 295, 296, 94, 95, 297, 298, 300, 301 ] },
    { d: "2026-07-06", place: "롯데월드", t: "롯데월드 재방문", c: "또 왔어요, 롯데월드! 애기 늑대 귀 쓴 우리 커플 🐺 구경하다 소품샵에도 들르고 신나는 하루였어.", ph: [302, 303, 304, 305, 306, 98, 101, 307, 308 ] },
    { d: "2026-07-12", place: "잠실 스카이타워", t: "높은 곳에서 본 야경", c: "하늘 가까운 곳에서 같이 본 풍경. 근데 내 눈엔 네가 더 예뻤어.", ph: [309, 310, 103, 104, 311, 312, 313, 107, 314, 315 ] },
    { d: "2026-07-26", place: "서울", t: "한약 맛 나던 커피집", c: "의외로 분위기가 좋았던 커피집! 커피에서 한약 맛만 나던 그곳 ㅋㅋ 그래도 너랑 있어서 좋았어.", ph: [109, 110, 111, 316, 317 ] },
    { d: "2026-08-01", place: "노량진 · 여의도", t: "더현대와 LF몰", c: "여의도 한강에 가는 길에 더현대랑 LF몰도 구경했어. 야구 포스터 앞에서도 찰칵!", ph: [117, 318, 118, 319, 320, 120 ] },
    { d: "2026-08-08", place: "서울", t: "카페 데이트", c: "특별한 일정은 없었지만 그냥 같이 있어서 좋았던 오후. 이런 날도 우리의 소중한 하루야.", ph: [321, 122, 322 ] },
    { d: "2026-08-15", place: "종로 · 경복궁", t: "경복궁 가던 날", c: "경복궁에 다녀온 날. 느낌 좋은 카페도 들르고 궁궐을 같이 걸으며 구경했어.", ph: [123, 323, 324, 325, 326, 327, 126, 329, 127 ] },
    { d: "2026-08-22", place: "한강버스", t: "처음 타본 한강버스", c: "배는 처음 타본 것 같아! 너무 재밌었어. 강바람 맞으며 같이 찍은 한 장 🚢", ph: [129, 332, 334, 336 ] },
    { d: "2026-09-18", place: "함께한 하루", t: "가을 문턱", c: "선선해진 날씨, 혜빵이가 준 사진첩을 보고 울기 직전이었던 저녁. 더 가까워진 우리.", ph: [337, 133, 338, 339, 340, 341, 342, 343 ] },
    { d: "2026-09-19", place: "인천 논현 양떼목장", t: "양떼목장 나들이", c: "의외로 꽃도 많고 너무 좋았던 날이야. 계절이 바뀌어도 우린 그대로네.", ph: [344, 134, 345, 346, 347, 137, 348, 138, 349, 350 ] },
    { d: "2026-10-04", place: "함께한 하루", t: "마스크팩 거울샷", c: "거울 앞에서 같이 찰칵. 이런 모습까지 보여줄 수 있는 사이가 됐네 ㅋㅋ", ph: [140, 351 ] },
    { d: "2026-10-24", place: "시흥", t: "해 질 녘 우리 동네", c: "시흥에서의 해 질 녘. 익숙한 동네도 너랑 있으면 새로워.", ph: [352, 142, 143, 353, 354, 355 ] },
    { d: "2026-10-29", place: "부산", t: "부산 여행 첫날", c: "기차 타고 부산으로! 목도리 두르고 설레던 마음 그대로 기억해.", ph: [146, 356, 148, 357, 358, 359, 150, 360, 361 ] },
    { d: "2026-10-30", place: "부산 영도다리", t: "영도다리에서", c: "맑은 하늘 아래 항구를 보며 걷던 날.", ph: [362, 363, 152, 364, 154, 155, 365, 366 ] },
    { d: "2026-10-31", place: "부산", t: "부산의 마지막 날", c: "바다와 카페, 그리고 우리. 헤어지기 싫은 여행 마지막 날.", ph: [367, 156, 368, 369, 158, 370, 371, 160, 372, 373 ], v: "d1101" },
    { d: "2026-11-20", place: "잠실?", t: "불빛 정원", c: "반짝이는 불빛 아래서도 네 웃음이 더 반짝였어.", ph: [162, 163 ] },
    { d: "2026-12-12", place: "인천역 상상플랫폼", t: "1주년 일주일 전", c: "상상플랫폼에서 찍은 사진. 우리 사진이 벌써 이만큼이야. 곧 1주년이네!", ph: [374, 164, 165, 375 ] },
    { d: "2026-01-18", place: "카페", t: "화환 걸린 아늑한 카페", c: "딸기 케이크에 아이스 아메리카노 시켜 놓고 쉬던 날. 냅킨으로 장미도 접어주고, 조명 예쁜 곳에서 한참 수다 떨었지. 이런 시간이 제일 좋아 ☕", ph: [500, 501, 503, 504, 505, 506] },
    { d: "2026-02-28", place: "서울", t: "초록 에이드 앞 혜빵이", c: "분위기 좋은 가게에서 에이드랑 맛있는 밥 먹은 날. 턱 괴고 있는 혜빵이도, 에이드 들고 장난치는 혜빵이도 다 사진으로 남겨둠 📸", ph: [507, 508, 509, 510, 511, 512, 513] },
    { d: "2026-04-01", place: "하늘", t: "보름달 뜬 밤", c: "이날은 달이 엄청 크고 밝았어. 같이 올려다본 하늘이라 더 예뻤던 밤 🌕", ph: [514, 515, 516, 517] },
    { d: "2026-04-24", place: "아쿠아리움", t: "아쿠아리움 데이트", c: "해파리 앞에서 손가락 인사하는 혜빵이, 물고기 구경에 푹 빠진 모습까지. 같이 셀카도 윙크로 찰칵! 바닷속 구경도 이뿌니랑 하니까 두 배로 재밌었어 🐠", ph: [518, 519, 520, 521, 522, 523, 524, 525] },
    { d: "2026-05-04", place: "개천 산책길", t: "산책하고 맛있는 점심", c: "초록 가득한 산책길 걷고, 맛있는 점심까지 먹은 알찬 하루였어 🌿", ph: [526, 528, 529, 530] },
    { d: "2026-05-31", place: "서울", t: "비빔밥 앞의 혜빵이", c: "예쁘게 차려진 비빔밥 앞에서 신난 혜빵이. 카메라를 가까이 들이대면 더 귀여워 ㅋㅋ", ph: [531, 532, 533, 534] },
    { d: "2026-07-07", place: "서울", t: "새 키링과 든든한 한 상", c: "둘이 맞춘 키링 구경하고, 돌솥 한 상 든든하게 먹은 날 🍚", ph: [535, 536] },
    { d: "2026-09-20", place: "서울", t: "꼭 붙어서", c: "머리 맞대고 찍은 귀여운 셀카. 얼굴이 가까워서 더 좋아 💕", ph: [537, 538] },  ];

  const NOTES = {
    500: "딸기 케이크와 아아 🍰", 501: "냅킨으로 접어준 장미 🌹", 507: "에이드 한 잔 들고", 510: "에이드 들고 찰칵", 513: "초록 에이드 앞 혜빵이", 514: "구름 뒤로 보이던 달", 518: "아쿠아리움 셀카", 519: "윙크 윙크 😉", 520: "물고기 구경 삼매경", 521: "해마 발견!", 523: "해파리 앞에서", 524: "손가락 인사 ☝️", 531: "머리 쓸어넘기는 혜빵이", 534: "비빔밥 클로즈업", 535: "새 키링", 536: "돌솥 한 상",
    200: "HAPPY BIRTHDAY 그림과 곰돌이 🎂", 205: "코트 잘 어울리는 우리 둘 🧥", 208: "거울 속 우리와 계란 인형", 211: "지하철에서 V ✌️", 219: "모자 쓴 잉뿡이",
    224: "한식집에서 맛있게 먹는 혜빵이 찰칵 😋", 226: "냠냠 🍚", 228: "밤 벚꽃 아래서 🌸", 230: "교복 입고 거울샷", 231: "붉은 달 같던 조명", 232: "포켓몬 가게 앞 혜빈이",
    233: "롯데월드를 걷는 혜빈이", 235: "놀이기구 앞에서", 238: "아점 준비하는 혜빈이 🍳", 239: "잠실의 밤", 242: "스타워즈 스톰트루퍼도 만났어",
    243: "맛있는 덮밥집 🍚", 246: "이 각도 찰떡 혜빵이", 250: "거울 속 인기", 252: "샐러드 한 접시 🥗", 253: "식당에서 혜빈이",
    259: "노을 지던 저녁", 261: "노을 아래 볼에 쪽 💋", 262: "강릉 출발 전 사당에서 한 끼 🍲", 264: "강릉역 올림픽 오륜 앞에서 😎", 266: "I ♥ GANGNEUNG 앞에서", 269: "거울 속 인기",
    272: "바다 앞에서 선글라스 😎", 274: "끼여우밍 💕", 275: "전공자 모먼트 🎨", 276: "색칠하는 혜빈이", 277: "노티드에서 한숨 돌리는 중 🍩", 278: "뽀쀼 😙",
    80: "별마당 도서관 📚", 282: "사진 전시 구경", 283: "고양이 친구", 284: "잔디밭 산책", 289: "구명조끼 입고 출발!", 290: "GOOD DAY 식당", 292: "물놀이 중인 인기 🏊", 293: "망원경으로 구경 중", 294: "오이도 모래사장",
    296: "남산타워 아래서", 302: "소품샵 구경", 303: "소품샵에서 같이", 307: "애기 늑대 커플 🐺", 318: "야구 포스터 앞에서 ⚾", 324: "경복궁 앞 혜빈이", 326: "경복궁 계단 앞에서",
    329: "잉꾸 자랑 혜빵", 332: "잠실에서 본 무지개 🌈", 334: "혜빵", 336: "노을 속 혜빈이", 337: "혜빵이가 준 사진첩 보고 울기 직전 잉꾸 🥹", 340: "예쁜 혜빵뽕 💕", 344: "월곶 추어탕 앞 잉기",
    345: "카페 음료 한 잔 ☕", 349: "장미 앞에서 🌹", 350: "장미 정원에서 볼에 쪽", 351: "거울 앞 셀카", 356: "목도리 두르고 출발! 🧣", 359: "부산의 밤 야경", 361: "다리가 보이는 야경에서 V",
    362: "항구 앞에서", 364: "바다 앞에서", 369: "카페에서 V", 372: "시원한 음료 한 잔 🥤", 374: "크리스마스 장식 앞에서 🎄"
  };
  const $ = (s, r = document) => r.querySelector(s);
  const story = $("#story");
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const pad = (n) => String(n).padStart(3, "0");
  const WD = ["일", "월", "화", "수", "목", "금", "토"];

  let lastMonth = "";
  days.sort((a, b) => (a.d < b.d ? -1 : a.d > b.d ? 1 : 0));
  days.forEach((day) => {
    const [y, m, dd] = day.d.split("-").map(Number);
    if (day.d.slice(0, 7) !== lastMonth) {
      lastMonth = day.d.slice(0, 7);
      const h = document.createElement("h3");
      h.className = "month reveal";
      h.innerHTML = `<span class="script">${y}</span> ${m}월`;
      story.appendChild(h);
    }
    const sec = document.createElement("article");
    sec.className = "day reveal";
    const label = day.dl || `${m}.${dd} <i>${WD[new Date(y, m - 1, dd).getDay()]}</i>`;
    sec.innerHTML =
      `<div class="day-head"><span class="date">${label}</span><span class="place">📍 ${esc(day.place)}</span></div>` +
      `<h4>${esc(day.t)}</h4><p>${esc(day.c)}</p>` +
      `<div class="strip">${day.ph.map((n) => `<div class="slide"><img src="assets/photos/${pad(n)}.jpg" alt="${esc(NOTES[n] || day.t)}" loading="lazy" decoding="async" onerror="if(!this.dataset.r){this.dataset.r=1;this.src=this.src}">${NOTES[n] ? `<span class="note">${esc(NOTES[n])}</span>` : ""}</div>`).join("")}${day.v ? `<div class="slide vid"><video src="assets/video/${day.v}.mp4#t=0.1" controls muted playsinline preload="metadata"></video></div>` : ""}</div>` +
      (day.ph.length > 1 || day.v ? `<p class="swipe">← 옆으로 넘겨봐요 (${day.ph.length}장${day.v ? " + 영상" : ""}) →</p>` : "");
    story.appendChild(sec);
  });

  // 날짜 카운터
  const today = new Date();
  const todayMid = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const DAY = 86400000;
  const dCount = Math.round((todayMid - START) / DAY) + 1;
  const anniv = new Date(START.getFullYear() + 1, START.getMonth(), START.getDate());
  const left = Math.round((anniv - todayMid) / DAY);
  $("#dday").textContent =
    left > 0 ? `1주년까지 D-${left}` : left === 0 ? "오늘이 바로 우리 1주년이야! 🎉" : "1주년을 지나도 매일이 기념일 💗";
  const daysEl = $("#days");
  let counterDone = false;
  const runCounter = () => {
    if (counterDone) return;
    counterDone = true;
    const t0 = performance.now();
    const tick = (t) => {
      const k = Math.min(1, (t - t0) / 1600);
      daysEl.textContent = Math.round(dCount * (1 - Math.pow(1 - k, 3))).toLocaleString();
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  daysEl.textContent = dCount.toLocaleString();

  // 스크롤 등장 효과
  const io = new IntersectionObserver((es) => {
    es.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      if (e.target.classList.contains("counter")) runCounter();
      io.unobserve(e.target);
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  // 하트
  const hearts = $("#hearts");
  const glyphs = ["💗", "💕", "🌸", "✨", "🤍"];
  for (let i = 0; i < 12; i++) {
    const s = document.createElement("span");
    s.textContent = glyphs[i % glyphs.length];
    s.style.left = Math.random() * 100 + "%";
    s.style.fontSize = 12 + Math.random() * 14 + "px";
    s.style.animationDuration = 9 + Math.random() * 10 + "s";
    s.style.animationDelay = -Math.random() * 14 + "s";
    hearts.appendChild(s);
  }

  // 오르골 BGM (Web Audio로 직접 합성한 자작 멜로디)
  const music = (() => {
    let ctx, master, timer, step = 0, nextTime = 0, level = 1, on = false;
    const EIGHTH = 0.44;
    const bars = [
      { c: [48, 60, 64, 67], m: [79, 0, 76, 0, 72, 0, 76, 0] },
      { c: [45, 57, 60, 64], m: [77, 0, 76, 0, 72, 0, 69, 0] },
      { c: [41, 57, 60, 65], m: [72, 0, 77, 0, 76, 0, 72, 0] },
      { c: [43, 59, 62, 67], m: [74, 0, 71, 0, 74, 0, 67, 0] },
      { c: [48, 60, 64, 67], m: [79, 0, 76, 0, 72, 76, 79, 0] },
      { c: [40, 59, 64, 67], m: [76, 0, 79, 0, 76, 0, 71, 0] },
      { c: [41, 57, 60, 65], m: [77, 0, 76, 74, 72, 0, 69, 0] },
      { c: [43, 59, 62, 67], m: [71, 0, 74, 0, 67, 0, 0, 0] },
    ];
    const arp = [0, 1, 2, 3, 2, 3, 2, 1];
    const hz = (m) => 440 * Math.pow(2, (m - 69) / 12);

    const note = (midi, t, vel, dur) => {
      const f = hz(midi);
      [[1, "triangle", 1], [4, "sine", 0.18]].forEach(([mul, type, g]) => {
        const o = ctx.createOscillator(), a = ctx.createGain();
        o.type = type; o.frequency.value = f * mul;
        a.gain.setValueAtTime(0.0001, t);
        a.gain.exponentialRampToValueAtTime(vel * g, t + 0.004);
        a.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        o.connect(a); a.connect(master);
        o.start(t); o.stop(t + dur + 0.05);
      });
    };

    const schedule = () => {
      while (nextTime < ctx.currentTime + 0.4) {
        const bar = bars[Math.floor(step / 8) % bars.length];
        const i = step % 8;
        note(bar.c[arp[i]], nextTime, arp[i] === 0 ? 0.16 : 0.09, arp[i] === 0 ? 1.8 : 1.1);
        if (bar.m[i]) note(bar.m[i], nextTime, 0.2, 1.6);
        nextTime += EIGHTH;
        step++;
      }
    };

    const init = () => {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      master = ctx.createGain();
      master.gain.value = 0.5 * level;
      const delay = ctx.createDelay(), fb = ctx.createGain(), wet = ctx.createGain();
      delay.delayTime.value = EIGHTH * 3 / 2;
      fb.gain.value = 0.35; wet.gain.value = 0.35;
      master.connect(ctx.destination);
      master.connect(delay); delay.connect(fb); fb.connect(delay); delay.connect(wet); wet.connect(ctx.destination);
    };

    return {
      start() {
        if (!ctx) init();
        ctx.resume();
        if (on) return;
        on = true;
        nextTime = ctx.currentTime + 0.1;
        schedule();
        timer = setInterval(schedule, 100);
      },
      stop() { on = false; clearInterval(timer); if (ctx) ctx.suspend(); },
      get on() { return on; },
      duck(v) {
        level = v;
        if (ctx) master.gain.setTargetAtTime(0.5 * v, ctx.currentTime, 0.2);
      },
    };
  })();

  const musicBtn = $("#musicBtn");
  let userMuted = false;
  const syncBtn = () => {
    musicBtn.classList.toggle("playing", music.on);
    musicBtn.classList.toggle("off", !music.on);
  };
  musicBtn.addEventListener("click", () => {
    if (music.on) { userMuted = true; music.stop(); } else { userMuted = false; music.start(); }
    syncBtn();
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && music.on) { music.stop(); syncBtn(); }
    else if (!document.hidden && !userMuted && $("#cover").classList.contains("hide")) { music.start(); syncBtn(); }
  });

  // 열기
  $("#openBtn").addEventListener("click", () => {
    $("#cover").classList.add("hide");
    document.body.classList.remove("locked");
    musicBtn.hidden = false;
    music.start();
    syncBtn();
    window.scrollTo(0, 0);
  });

  $("#replayBtn").addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  // 영상: 화면에 보일 때만 재생, 탭하면 소리 on/off (이때 BGM은 줄임)
  const vids = [...document.querySelectorAll(".video video")];
  const vio = new IntersectionObserver((es) => {
    es.forEach((e) => {
      const v = e.target;
      if (e.isIntersecting) v.play().catch(() => {});
      else { v.pause(); if (!v.muted) setSound(v, false); }
    });
  }, { threshold: 0.5 });
  const setSound = (v, on) => {
    vids.forEach((o) => { o.muted = true; o.parentElement.classList.remove("sound"); });
    if (on) { v.muted = false; v.parentElement.classList.add("sound"); }
    music.duck(on ? 0.12 : 1);
  };
  vids.forEach((v) => {
    vio.observe(v);
    v.addEventListener("click", () => setSound(v, v.muted));
  });

  // 사진 크게 보기
  const lb = $("#lightbox"), lbImg = $("img", lb);
  story.addEventListener("click", (e) => {
    const img = e.target.closest(".slide img");
    if (!img) return;
    lbImg.src = img.src; lb.hidden = false;
  });
  lb.addEventListener("click", () => { lb.hidden = true; });
})();
