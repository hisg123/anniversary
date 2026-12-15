(() => {
  const START = new Date(2025, 11, 20);

  const PLACES = { all: "전체", incheon: "인천", jamsil: "잠실", seoul: "서울", gangneung: "강릉", busan: "부산", etc: "그 외" };
  const days = [
    { d: "2026-01-10", p: "etc", place: "스튜디오", t: "함께 찍은 첫 촬영", c: "곰돌이, 풍선, 강아지 인형까지. 둘이 꾸며놓고 찍은 이날이 우리 앨범의 시작 같아.", ph: [2, 3, 5, 7] },
    { d: "2026-02-22", p: "incheon", place: "인천", t: "2월의 인천", c: "아직 쌀쌀했던 겨울, 점점 가까워지던 우리.", ph: [10, 12] },
    { d: "2026-03-08", p: "incheon", place: "인천", t: "지하철 셀카", c: "패딩 입고 붙어 앉아 찍은 사진. 어디를 가든 네 옆이 제일 따뜻해.", ph: [15, 18] },
    { d: "2026-03-21", p: "incheon", place: "인천", t: "봄이 오던 날", c: "코트 입고 하루 종일 같이 걸었던 날.", ph: [21, 23, 25] },
    { d: "2026-03-22", p: "seoul", place: "서울", t: "이어진 주말", c: "어제도 만났는데 오늘도 또 보고 싶었어.", ph: [27] },
    { d: "2026-04-04", p: "incheon", place: "인천", t: "벚꽃 밤", c: "밤에 보는 벚꽃은 더 예쁘더라. 너랑 봐서 더.", ph: [28, 32] },
    { d: "2026-04-10", p: "jamsil", place: "잠실 롯데월드", t: "교복 데이트", c: "교복 입고 헬멧 쓰고 신나게 놀았던 롯데월드. 우리 완전 학생 같았지?", ph: [34, 36, 38, 39] },
    { d: "2026-04-11", p: "jamsil", place: "잠실", t: "다음 날도 잠실", c: "여운이 남아서 한 장 더.", ph: [40] },
    { d: "2026-05-16", p: "jamsil", place: "잠실", t: "불빛 아래 밤산책", c: "반짝이는 밤, 가까이서 찍은 우리.", ph: [49, 51] },
    { d: "2026-05-22", p: "etc", place: "밤거리", t: "집에 가기 아쉬운 밤", c: "헤어지기 싫어서 한 장 더 남겼어.", ph: [54] },
    { d: "2026-05-24", p: "seoul", place: "서울", t: "서울 데이트", c: "낮부터 밤까지 꽉 채운 하루. 밤 공원 산책이 특히 좋았어.", ph: [56, 58, 60] },
    { d: "2026-05-30", p: "incheon", place: "인천", t: "노을 지는 시간", c: "하늘이 붉어지던 저녁, 네 얼굴도 노을빛이었어.", ph: [64] },
    { d: "2026-06-04", p: "etc", place: "여행 전날", t: "설렘 가득한 하루", c: "내일은 바다 보러 가는 날! 벌써부터 신났던 우리.", ph: [65, 67, 70] },
    { d: "2026-06-05", p: "gangneung", place: "강릉", t: "우리의 강릉 여행", c: "강릉역에서 선글라스 끼고 출발! 바다도 카페도, 어디든 같이라서 좋았어.", ph: [71, 74, 75, 76] },
    { d: "2026-06-13", p: "etc", place: "수원·용인", t: "6월의 저녁", c: "해 질 녘 함께 앉아 있던 시간.", ph: [78, 80] },
    { d: "2026-06-21", p: "etc", place: "서울 근교", t: "여름의 시작", c: "더워져도 붙어 있는 건 변함없어.", ph: [84] },
    { d: "2026-06-27", p: "etc", place: "함께한 하루", t: "커플 유니폼", c: "맞춰 입은 듯 어울렸던 날. 하루 종일 즐거웠어.", ph: [87, 89, 91] },
    { d: "2026-07-05", p: "seoul", place: "남산", t: "남산타워 가던 날", c: "구름 낀 날이었지만 네 웃음에 하늘이 맑아졌어.", ph: [92, 94, 95] },
    { d: "2026-07-06", p: "jamsil", place: "롯데월드", t: "고양이 귀 데이", c: "고양이 귀를 쓴 너, 이 얼굴에 또 반했어.", ph: [98, 101] },
    { d: "2026-07-12", p: "jamsil", place: "잠실", t: "높은 곳에서 본 야경", c: "높은 곳에서 내려다본 도시도 예뻤지만 네 얼굴이 제일이었어.", ph: [103, 104, 107] },
    { d: "2026-07-26", p: "seoul", place: "서울 용산", t: "맛있는 저녁", c: "같이 먹으면 뭐든 맛있어. 식당 부스에 둘이 나란히.", ph: [109, 110, 111] },
    { d: "2026-08-01", p: "seoul", place: "서울 여의도", t: "8월의 첫날", c: "더운 여름, 시원한 아이스크림처럼 달콤했던 하루.", ph: [117, 118, 120] },
    { d: "2026-08-08", p: "seoul", place: "서울", t: "카페 데이트", c: "별것 없어도 좋은 오후.", ph: [122] },
    { d: "2026-08-15", p: "seoul", place: "서울 종로", t: "광복절 나들이", c: "쉬는 날 같이 걷던 도심 산책.", ph: [123, 126, 127] },
    { d: "2026-08-22", p: "seoul", place: "한강", t: "한강 위에서", c: "강바람 맞으며 찍은 한 장. 바람도 우리 편이었어.", ph: [129] },
    { d: "2026-09-18", p: "etc", place: "함께한 하루", t: "가을 문턱", c: "선선해진 날씨, 더 가까워진 우리.", ph: [133] },
    { d: "2026-09-19", p: "etc", place: "카페 · 나들이", t: "가을 나들이", c: "카페에서 쉬다가 동물 구경까지. 계절이 바뀌어도 우린 그대로야.", ph: [134, 137, 138] },
    { d: "2026-10-04", p: "incheon", place: "인천", t: "깊어가는 밤", c: "마스크팩하고 거울 앞에서 찰칵. 이런 모습까지 보여줄 수 있는 사이.", ph: [140] },
    { d: "2026-10-24", p: "incheon", place: "인천", t: "해 질 녘 우리 동네", c: "익숙한 동네도 너랑 있으면 새로워.", ph: [142, 143] },
    { d: "2026-10-29", p: "busan", place: "부산", t: "부산 여행 첫날", c: "기차 타고 부산으로! 목도리 두르고 설레던 마음 그대로 기억해.", ph: [146, 148, 150] },
    { d: "2026-10-30", p: "busan", place: "부산", t: "바다가 보이는 항구", c: "맑은 하늘 아래 항구의 배들을 보며 걷던 날.", ph: [152, 154, 155] },
    { d: "2026-10-31", p: "busan", place: "부산", t: "부산의 마지막 날", c: "바다와 카페, 그리고 우리. 헤어지기 싫은 여행 마지막 날.", ph: [156, 158, 160] },
    { d: "2026-11-20", p: "etc", place: "드림 라이트 가든", t: "불빛 정원", c: "반짝이는 불빛 아래서도 네 웃음이 더 반짝였어.", ph: [162, 163] },
    { d: "2026-12-12", p: "incheon", place: "인천", t: "1주년 일주일 전", c: "우리 사진이 벌써 이만큼이야. 곧 1주년이네.", ph: [164, 165] },
  ];

  const $ = (s, r = document) => r.querySelector(s);
  const story = $("#story");
  const filters = $("#filters");
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const pad = (n) => String(n).padStart(3, "0");
  const WD = ["일", "월", "화", "수", "목", "금", "토"];

  let lastMonth = "";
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
    sec.dataset.place = day.p;
    sec.innerHTML =
      `<div class="day-head"><span class="date">${m}.${dd} <i>${WD[new Date(y, m - 1, dd).getDay()]}</i></span><span class="place">📍 ${esc(day.place)}</span></div>` +
      `<h4>${esc(day.t)}</h4><p>${esc(day.c)}</p>` +
      `<div class="strip">${day.ph.map((n) => `<div class="slide"><img src="assets/photos/${pad(n)}.jpg" alt="${esc(day.t)}" loading="lazy" decoding="async"></div>`).join("")}</div>` +
      (day.ph.length > 1 ? `<p class="swipe">← 옆으로 넘겨봐요 (${day.ph.length}장) →</p>` : "");
    story.appendChild(sec);
  });

  const used = new Set(days.map((d) => d.p));
  Object.keys(PLACES).filter((k) => k === "all" || used.has(k)).forEach((k) => {
    const b = document.createElement("button");
    const cnt = k === "all" ? days.length : days.filter((d) => d.p === k).length;
    b.className = "chip" + (k === "all" ? " on" : "");
    b.textContent = `${PLACES[k]} ${cnt}`;
    b.onclick = () => {
      filters.querySelectorAll(".chip").forEach((c) => c.classList.toggle("on", c === b));
      story.querySelectorAll(".day").forEach((el) => { el.hidden = k !== "all" && el.dataset.place !== k; });
      story.querySelectorAll(".month").forEach((el) => { el.hidden = k !== "all"; });
      filters.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    filters.appendChild(b);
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
