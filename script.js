(() => {
  const START = new Date(2025, 11, 20);

  const chapters = [
    {
      script: "Chapter 1", title: "우리의 겨울",
      desc: "서툴고 설레던 처음의 시간 ❄️",
      photos: [
        { src: "dream", t: "불빛보다 반짝였던 너", c: "드림 라이트 가든의 반짝이는 불빛 아래서. 근데 내 눈엔 불빛보다 네 웃음이 훨씬 더 반짝였어." },
        { src: "catbooth", t: "고양이 두 마리 등장", c: "고양이 귀를 쓰고 꼭 끌어안은 포토부스. 이날 제일 많이 웃고, 제일 많이 안았던 것 같아." },
      ],
    },
    {
      script: "Chapter 2", title: "봄을 향해서",
      desc: "같이 있으면 계절이 바뀌는 것도 설렜어 🌸",
      photos: [
        { src: "cafe", t: "별것 없어도 좋은 오후", c: "카페에 마주 앉아 시시콜콜한 얘기만 해도 하루가 금세 가던 날. 브이하는 네가 너무 귀여워서 한참 봤어." },
        { src: "sunkiss", t: "볼에 쪽 🐥", c: "햇살이 좋아서, 네가 옆에 있어서. 참을 수가 없었어. 사진 속 입술 모양이 내 마음이야." },
        { src: "ktx", t: "어디든 같이 떠나는 설렘", c: "기차역 승강장에서 찍은 한 장. 초록색 목도리 두르고 둘이 같은 곳으로 가는 길이 너무 좋았어." },
        { src: "cherry", t: "꽃보다 너", c: "벚꽃 같은 꽃 아래서 머리를 콩 맞대고. 꽃이 이렇게 많은데 나는 네 얼굴만 보였어." },
      ],
    },
    {
      script: "Chapter 3", title: "아무것도 안 해도 좋은 날들",
      desc: "꾸미지 않아도 되는 사이가 된다는 건 🫶",
      photos: [
        { src: "lying", t: "나란히 누워서", c: "화장도 안 하고 잠옷 입은 채로 나란히 누운 날. 이 사진이 제일 편해 보여서 제일 좋아." },
        { src: "blur", t: "흔들려서 더 좋은 사진", c: "초점은 엉망인데 둘 다 너무 신나 보여서 절대 못 지워. 우리 같이 있을 때 딱 이 모습이잖아." },
        { src: "mask", t: "팩하고 거울 앞에서", c: "똑같은 보라색 티에 똑같은 팩까지. 이런 모습까지 보여줄 수 있는 사이라는 게 난 참 좋아." },
        { src: "drawing", t: "마음이 담긴 그림", c: "나를 그려서 건네준 생일 카드. 그림도 글씨도, 정성이 보여서 아직도 소중히 간직하고 있어." },
        { src: "mono", t: "인생네컷, 하트는 필수", c: "모노맨션에서 찍은 네 컷. 하트 만드는 네가 너무 귀여워서 네 장 모두 대표 사진이야." },
        { src: "kiosk", t: "화면 속의 우리", c: "촬영 화면에 비친 우리 둘. 같은 곳을 보며 웃고 있는 모습이 마치 영화의 한 장면 같았어." },
      ],
    },
    {
      script: "Chapter 4", title: "함께 떠난 날들",
      desc: "너랑 가면 어디든 여행이었어 🚆🌊",
      photos: [
        { src: "gangneung", t: "강릉 도착!", c: "강릉역 앞에서 선글라스 끼고 출발. 도착하자마자 이미 신났던 우리." },
        { src: "sea", t: "탁 트인 동해", c: "파란 바다 앞에서 브이하는 너. 바다도 예뻤는데 네가 더 예뻤다는 건 비밀 아닌 비밀." },
        { src: "mascot", t: "엄지 척! 👍", c: "선글라스 쓴 노란 친구 앞에서 엄지 척. 우리 둘 표정이 서로 너무 웃겨서 아직도 보면 웃음이 나." },
        { src: "namsan", t: "남산타워 아래서", c: "구름 낀 날이었지만 네 윙크 한 번에 하늘이 맑아졌어." },
        { src: "izna", t: "거울 속의 우리", c: "커다란 거울에 비친 우리를 찰칵. 이 순간도 우리의 앨범에 쏙 담았어." },
        { src: "lotte", t: "윙크하는 고양이", c: "고양이 귀를 쓰고 한쪽 눈을 찡긋하던 너. 그 표정에 또 반했어." },
        { src: "aquarium", wide: true, t: "상어보다 사랑스러운 우리", c: "상어들 사이에서 브이! 그날 수족관에서 제일 귀여운 건 상어가 아니라 우리였어." },
        { src: "helmet", t: "교복 입고 헬멧 쓰고", c: "이렇게 장난을 쳐도 같이 하면 다 재밌어. 나이가 들어도 우린 이렇게 놀자." },
      ],
    },
    {
      script: "Chapter 5", title: "반짝이는 밤",
      desc: "하루의 끝에도 네가 있어서 🌙",
      photos: [
        { src: "ship", t: "밤바다 위에서", c: "어두운 바다 위 난간에서 찍은 한 장. 주변은 까만데 네 얼굴만 환하게 보였어." },
        { src: "street", t: "집에 가기 아쉬운 길", c: "데이트가 끝나가는 밤, 헤어지기 싫어서 한 장 더 찍었어." },
        { src: "park", t: "도시의 불빛을 보며 산책", c: "나는 표정이 좀 이상하지만(ㅋㅋ) 네 옆이라서 괜찮아. 불빛 아래 걷던 밤 산책이 너무 좋았어." },
        { src: "rose", wide: true, t: "장미보다 예쁜 너", c: "장미가 가득한 곳에서 볼에 쪽. 빨간 장미가 이렇게 많은데도 내 눈엔 너만 보였어." },
      ],
    },
  ];

  const $ = (s, r = document) => r.querySelector(s);
  const story = $("#story");

  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  chapters.forEach((ch) => {
    const sec = document.createElement("section");
    sec.className = "chapter reveal";
    sec.innerHTML = `<p class="script">${esc(ch.script)}</p><h3>${esc(ch.title)}</h3><p class="chapter-desc">${esc(ch.desc)}</p>`;
    story.appendChild(sec);
    ch.photos.forEach((p) => {
      const fig = document.createElement("figure");
      fig.className = "photo reveal" + (p.wide ? " wide" : "");
      fig.innerHTML =
        `<div class="frame"><img src="assets/img/${p.src}.jpg" alt="${esc(p.t)}" loading="lazy" decoding="async"></div>` +
        `<figcaption><b>${esc(p.t)}</b>${esc(p.c)}</figcaption>`;
      story.appendChild(fig);
    });
  });

  // 날짜 카운터
  const today = new Date();
  const todayMid = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const DAY = 86400000;
  const days = Math.round((todayMid - START) / DAY) + 1;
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
      daysEl.textContent = Math.round(days * (1 - Math.pow(1 - k, 3))).toLocaleString();
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  daysEl.textContent = days.toLocaleString();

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
    const img = e.target.closest(".frame img");
    if (!img) return;
    lbImg.src = img.src; lb.hidden = false;
  });
  lb.addEventListener("click", () => { lb.hidden = true; });
})();
