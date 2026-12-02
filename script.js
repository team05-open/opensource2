/* 동작 코드 - 평소엔 건드릴 필요 없어요. 앨범/곡 내용은 data.js에서 수정하세요. */
const $ = s => document.querySelector(s);
const grad = c => `linear-gradient(135deg, ${c[0]}, ${c[1]})`;
// 사진이 없거나 경로가 틀려도 색 그라데이션이 대신 보이도록 겹쳐서 지정
const bgOf = a => (a.cover ? `url('${a.cover}'), ` : "") + grad(a.colors);
const trackBg = (t, a) => t.img ? `url('${t.img}'), ${bgOf(a)}` : bgOf(a);
// 곡에 artist 가 있으면 그것, 없으면 앨범 공통 artist
const artistOf = (t, a) => t.artist || a.artist;
// 주소창의 #앨범id (공백/한글이 들어 있어도 읽히게 디코딩)
const hashId = () => { const h = location.hash.slice(1); try{ return decodeURIComponent(h); }catch(e){ return h; } };
// Spotify 검색 주소 (곡 제목 + 아티스트로 자동 검색)
const spSearch = (q, type) => `https://open.spotify.com/search/${encodeURIComponent(q)}/${type}`;
const ytId = u => { const m = (u||"").match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/); return m ? m[1] : null; };

/* --- 목록 + 장르 필터 --- */
let tab = "곡", tabTimer = null;
// 목록 화면으로 돌아올 때의 스크롤 위치: 추천 곡이 있으면 추천 곡부터 보이게, 없으면 앨범 목록부터
const listTop = () => {
  const f = $("#feature"), el = f.hidden ? $("#panes") : f;
  return el.getBoundingClientRect().top + window.scrollY - (f.hidden ? 70 : 0);
};
function renderFilters(){
  $("#filters").innerHTML = ["곡","음반"].map(g =>
    `<button class="${g===tab?'on':''}" data-g="${g}">${g}</button>`).join("");
  $("#filters").querySelectorAll("button").forEach(b => b.onclick = () => setTab(b.dataset.g));
}
/* 곡 <-> 음반 전환: 나가는 쪽이 하나씩 차례로 옆으로 빠져나간 뒤, 반대편에서 하나씩 차례로 들어옴
   (음반으로 갈 때: 앨범은 오른쪽으로 나가고 음반은 왼쪽에서 펼쳐짐 / 돌아올 땐 반대)
   들어오는 쪽이 조금 늦게(WAIT) 시작해서 서로 겹치지 않음 */
const STEP = 45, DUR = 600, WAIT = 420;   // style.css 의 --step / --dur / --wait 와 같은 값(ms)
const REC_STEP = 32, REC_WAIT = 520;     // 음반 탭으로 갈 때: 큰 제목이 먼저 올라오고(REC_WAIT ms 뒤) 음반이 더 촘촘하게 쫘라락 (style.css .records 와 같은 값)
function setTab(next){
  if(next === tab) return;
  const grid = $("#grid"), rec = $("#records"), panes = $("#panes"), toRec = next === "음반";
  const inP = toRec ? rec : grid, outP = toRec ? grid : rec;
  clearTimeout(tabTimer);
  panes.classList.add("moving"); document.body.classList.add("tabmoving");   // 움직이는 동안만 GPU 가속 + 상단바 블러 끔
  void panes.offsetWidth;
  inP.hidden = false;
  outP.classList.remove("entering");
  inP.classList.remove("off-left", "off-right");
  inP.classList.add("entering", toRec ? "off-left" : "off-right");   // 들어오기 전 시작 위치
  void inP.offsetWidth;
  inP.classList.remove("off-left", "off-right");                      // -> 제자리로
  outP.classList.add(toRec ? "off-right" : "off-left");               // 나가는 쪽 옆으로 이동
  tab = next; renderFilters();
  if(next === "곡") window.scrollTo({ top: listTop(), behavior: "smooth" });      // 음반 -> 곡: 추천 곡부터 앨범까지 보이게 위로
  else {
    const y = $("#panes").getBoundingClientRect().top + window.scrollY - 70;
    if(window.scrollY < y - 10) window.scrollTo({ top: y, behavior: "smooth" });   // 첫 화면에서 눌렀으면 목록 위치로
  }
  const wait = toRec ? REC_WAIT : WAIT, step = toRec ? REC_STEP : STEP;
  const total = wait + Math.min(albums.length - 1, 10) * step + DUR + 100;        // 맨 마지막 것이 다 움직일 때까지
  tabTimer = setTimeout(() => {
    outP.hidden = true; outP.classList.remove("off-left", "off-right");
    inP.classList.remove("entering");
    panes.classList.remove("moving"); document.body.classList.remove("tabmoving");
  }, total);
}

/* 음반 보기: LP 모양 + 누르면 오른쪽에 설명글 (곡 재생 없음) */
function renderRecords(){
  $("#recList").innerHTML = albums.map((a, i) => `
    <button class="rec" data-id="${a.id}" aria-label="${a.title}" style="--i:${Math.min(i, 10)};--z:${albums.length - i}">
      <div class="disc"><div class="disc-spin"><div class="disc-label" style="background-image:${bgOf(a)}"></div></div></div>
      <h3>${a.title}</h3><p>${a.artist}</p>
    </button>`).join("");
  $("#recList").querySelectorAll(".rec").forEach(b => b.onclick = () => selectRecord(b.dataset.id, b));
}
function selectRecord(id, srcEl){
  const a = albums.find(x => x.id === id);
  const bg = bgOf(a);
  $("#rvBg").style.backgroundImage = bg;                 // 뒷배경: 흐릿하게
  $("#rvLabel").style.backgroundImage = bg;              // 음반 가운데 라벨: 선명하게
  $("#rvTitle").textContent = a.title;
  $("#rvMeta").textContent = `${a.artist} · ${a.year} · ${a.genre}`;
  $("#rvDesc").textContent = a.desc || "";  // 설명글: 오른쪽
  // 누른 음반 자리에서 커지면서 나오게 (눌린 음반 위치 -> 큰 음반 위치)
  const rd = document.querySelector(".rv-disc"), small = srcEl && srcEl.querySelector(".disc");
  if(small && !matchMedia("(prefers-reduced-motion: reduce)").matches){
    const from = small.getBoundingClientRect();
    rd.style.transition = "none"; rd.style.transform = "none"; rd.style.opacity = "1";
    const to = rd.getBoundingClientRect();
    rd.style.transform = `translate(${from.left + from.width/2 - (to.left + to.width/2)}px,${from.top + from.height/2 - (to.top + to.height/2)}px) scale(${from.width / to.width})`;
    void rd.offsetWidth;
    rd.style.transition = "transform .75s cubic-bezier(.2,.7,.2,1), opacity .3s ease";
    rd.style.transform = "none";
  }
  $("#recView").classList.add("open");
  document.body.classList.add("lock");
  $("#rvClose").focus({ preventScroll:true });
}
function closeRecord(){
  $("#recView").classList.remove("open");
  if(!$("#player").classList.contains("open")) document.body.classList.remove("lock");
}
$("#rvClose").onclick = closeRecord;
$("#rvLogo").onclick = closeRecord;
$("#rvBody").onclick = e => { if(e.target === $("#rvBody")) closeRecord(); };   // 빈 곳을 눌러도 닫힘
document.addEventListener("keydown", e => { if(e.key === "Escape") closeRecord(); });
function renderGrid(){
  $("#grid").innerHTML = albums.map((a, i) => `
    <a class="card" href="#${a.id}" style="--i:${Math.min(i, 10)}">
      <div class="cover" style="background-image:${bgOf(a)}"></div>
      <h3>${a.title}</h3><p>${a.artist}</p>
    </a>`).join("");
}

/* --- 앨범 상세 --- */
let cur = null, list = [];          // 지금 화면에 보이는 앨범 / 그 곡 목록
let pa = null, pl = [], idx = -1;   // 지금 "재생 중인" 앨범 / 그 곡 목록 / 몇 번째 곡 (다른 앨범 화면으로 가도 유지)
function renderDetail(a){
  cur = a;
  $("#heroBg").style.backgroundImage = bgOf(a);
  $("#heroCover").style.backgroundImage = bgOf(a);
  $("#dTitle").textContent = a.title;
  $("#dMeta").textContent = `${a.artist} · ${a.year} · ${a.genre}`;
  list = [...a.tracks].sort((x,y) => (y.main?1:0) - (x.main?1:0)); // 대표곡 먼저
  $("#trackList").innerHTML = list.map((t,i) => `
    <li data-i="${i}" tabindex="0" role="button" class="${ytId(t.url)?'':'nolink'}">
      <span class="play">▶</span><span class="name">${t.t}<small class="t-artist">${artistOf(t, a)}</small></span>
      ${t.main?'<span class="badge">대표곡</span>':''}<span class="len">${t.l||""}</span></li>`).join("");
  $("#trackList").querySelectorAll("li").forEach(li => {
    li.onclick = () => openPlayer(+li.dataset.i);
    li.onkeydown = e => { if(e.key==="Enter"||e.key===" "){ e.preventDefault(); openPlayer(+li.dataset.i); } };
  });
    document.title = `${a.title} - ${site.title}`;
  markNow();                                        // ← 추가
}
// ↓ 여기부터 새로 추가
// 곡 목록에서 지금 재생 중인 곡에 표시
function markNow(){
  $("#trackList").querySelectorAll("li").forEach(li =>
    li.classList.toggle("now", pa === cur && idx >= 0 && +li.dataset.i === idx));
}

/* --- 셔플: 재생 중인 앨범 안에서만 섞음 --- */
let shuffle = false, order = [];    // order = 섞인 재생 순서 (곡 번호 배열)
try{ shuffle = localStorage.getItem("shuffle") === "1"; }catch(e){}   // 새로고침해도 셔플 상태 기억
function makeOrder(first){          // Fisher–Yates 섞기. first 를 주면 그 곡을 맨 앞에
  const o = pl.map((_, i) => i);
  for(let i = o.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; }
  if(first != null && first >= 0){ o.splice(o.indexOf(first), 1); o.unshift(first); }
  return o;
}
function setShuffle(on){
  shuffle = on;
  try{ localStorage.setItem("shuffle", on ? "1" : "0"); }catch(e){}
  if(on && pl.length) order = makeOrder(idx);       // 켜는 순간: 지금 곡을 맨 앞에 두고 나머지를 섞음
  ["#pShuf", "#mShuf"].forEach(s => { $(s).classList.toggle("on", on); $(s).setAttribute("aria-pressed", on); });
}
// d = +1 다음 곡 / -1 이전 곡
function step(d){
  if(!pl.length) return;
  if(!shuffle) return playTrack(idx + d);           // 셔플 꺼짐: 순서대로
  let p = order.indexOf(idx) + d;
  if(p >= order.length){                            // 한 바퀴 다 돌면 다시 섞기 (방금 곡이 바로 또 나오지 않게)
    order = makeOrder(null);
    if(order.length > 1 && order[0] === idx) [order[0], order[1]] = [order[1], order[0]];
    p = 0;
  } else if(p < 0) p = order.length - 1;
  playTrack(order[p]);
}

/* --- 재생 화면 (유튜브 영상은 숨기고 소리 + 진행바만 사용) --- */
let hintTimer = null, yt = null, apiReady = false, pendingId = null, dragging = false, timer = null;
const fmt = s => { s = Math.max(0, Math.floor(s||0)); return Math.floor(s/60) + ":" + String(s%60).padStart(2,"0"); };

window.onYouTubeIframeAPIReady = () => { apiReady = true; if(pendingId) loadVideo(pendingId); };

function loadVideo(id){
  if(!apiReady){ pendingId = id; return; }
  pendingId = null;
  if(yt){ yt.loadVideoById(id); return; }
  yt = new YT.Player("pYT", {
    width:"200", height:"200", videoId:id,
    playerVars:{ autoplay:1, playsinline:1, rel:0 },
    events:{
      onReady: e => e.target.playVideo(),
      onStateChange: e => {
        const playing = e.data === 1;
        $("#player").classList.toggle("playing", playing);   // 재생 중일 때만 원반이 돌아감
        $("#mini").classList.toggle("playing", playing);
        if(playing) showMsg("");
        $("#pToggle").textContent = $("#mToggle").textContent = playing ? "❚❚" : "▶";
        if(playing) startTick(); else if(e.data !== 3) stopTick();
        if(e.data === 0 && pl.length > 1) step(1);   // 끝나면 다음 곡 (셔플이면 섞인 순서대로)
      },
      onError: e => {
        const c = e.data;
        if(c === 153 || c === 152) showMsg("파일로 직접 연 화면에서는 재생이 안 돼요. Live Server나 GitHub 주소로 열어 주세요.");
        else if(c === 101 || c === 150) showMsg("이 영상은 올린 사람이 외부 재생을 막아뒀어요. 다른 영상 링크로 바꿔 주세요.");
        else if(c === 2 || c === 100) showMsg("영상 링크를 찾을 수 없어요. 주소가 맞는지 확인해 주세요.");
        else showMsg("이 영상을 재생할 수 없어요. (오류 " + c + ")");
      }
    }
  });
}
function showMsg(m){ $("#pMsg").textContent = m; $("#pMsg").hidden = !m; }
function startTick(){ stopTick(); timer = setInterval(tick, 120); tick(); }
function stopTick(){ clearInterval(timer); }
function tick(){
  if(!yt || !yt.getDuration || dragging) return;
  const d = yt.getDuration() || 0, c = yt.getCurrentTime() || 0;
  $("#pCur").textContent = fmt(c); $("#pDur").textContent = fmt(d);
  setBar(d ? c/d*1000 : 0);
}
function setBar(v){
  $("#pBar").value = v; $("#pBar").style.setProperty("--p", (v/10) + "%");
  $("#mFill").style.width = (v/10) + "%";          // 미니 플레이어 진행바도 같이
}

// 앨범 화면에서 곡을 눌렀을 때: 이 앨범을 "재생 중인 앨범"으로 정하고 재생 화면을 띄움
function openPlayer(i){
  pa = cur; pl = list;
  if(shuffle) order = makeOrder(i);                 // 새 앨범이면 이 앨범 곡들로 새로 섞기
  playTrack(i);
  showPlayer();
}
// 곡 바꾸기 (재생 화면이 열려 있든, 미니 플레이어 상태든 상관없이)
function playTrack(i){
  idx = (i + pl.length) % pl.length;
  const t = pl[idx], a = pa, id = ytId(t.url);
  $("#pBg").style.backgroundImage = trackBg(t, a);     // 뒷배경: 흐릿하게
  $("#pCover").style.backgroundImage = trackBg(t, a);  // 가운데: 선명하게
  $("#pTitle").textContent = t.t;
  $("#pArtist").textContent = artistOf(t, a);
  $("#pSpBtn").href = spSearch(`${t.t} ${artistOf(t, a)}`, "tracks");       // 이 곡: Spotify 곡 검색
  setBar(0); $("#pCur").textContent = "0:00"; $("#pDur").textContent = t.l || "0:00";
  $("#pToggle").textContent = $("#mToggle").textContent = "▶";
  $("#player").classList.remove("playing"); $("#mini").classList.remove("playing");
  $("#pDiscLabel").style.backgroundImage = trackBg(t, a);   // 원반 가운데 라벨
  // 미니 플레이어 내용
  $("#mini").classList.remove("empty");
  $("#mCover").style.backgroundImage = trackBg(t, a);
  $("#mTitle").textContent = t.t;
  $("#mArtist").textContent = artistOf(t, a);
  markNow();
  if(id){
    showMsg(""); loadVideo(id);
    clearTimeout(hintTimer);                             // 3초 안에 재생이 안 시작되면 ▶ 누르라고 안내
    hintTimer = setTimeout(() => {
      if($("#player").classList.contains("open") && !$("#player").classList.contains("playing") && !$("#pMsg").textContent)
        showMsg("재생이 시작되지 않았어요. ▶ 버튼을 눌러 주세요.");
    }, 3000);
  }
  else { showMsg("이 곡은 아직 유튜브 링크가 없어요. data.js에서 url을 추가해 주세요."); if(yt && yt.stopVideo) yt.stopVideo(); }
}
// 큰 재생 화면 열기 (미니 플레이어는 그 아래에 그대로 있음)
function showPlayer(){
  $("#player").classList.add("open");
  document.body.classList.add("lock");
}
// 큰 재생 화면 닫기 → 음악은 계속, 아래에 미니 플레이어
function minimizePlayer(){
  if(!$("#player").classList.contains("open")) return;
  $("#player").classList.remove("open");
  if(!$("#recView").classList.contains("open")) document.body.classList.remove("lock");
}
// 완전히 끄기 (미니 플레이어의 ✕)
function stopPlayer(){
  $("#player").classList.remove("open", "playing");
  if(!$("#recView").classList.contains("open")) document.body.classList.remove("lock");
  setEmpty();
  stopTick(); clearTimeout(hintTimer);
  if(yt && yt.stopVideo) yt.stopVideo();
  pa = null; pl = []; idx = -1; order = [];
  markNow();
}
// 미니 플레이어를 "곡 없음" 상태로 (처음 접속했을 때 / ✕로 끈 뒤)
function setEmpty(){
  $("#mini").classList.add("empty");
  $("#mini").classList.remove("playing");
  $("#mCover").style.backgroundImage = "";
  $("#mTitle").textContent = "선택된 곡이 없어요";
  $("#mArtist").textContent = "▶를 누르면 추천 곡을 틀어요";
  $("#mToggle").textContent = "▶";
  setBar(0);
}
function togglePlay(){
  if(!yt || !yt.getPlayerState) return;
  yt.getPlayerState() === 1 ? yt.pauseVideo() : yt.playVideo();
}
$("#pSpBtn").addEventListener("click", () => { if(yt && yt.pauseVideo) yt.pauseVideo(); });   // Spotify로 넘어가면 유튜브 소리는 멈춤
$("#pClose").onclick = minimizePlayer;
$("#pLogo").onclick = () => {                       // 로고: 재생 화면을 줄이고 재생 중인 앨범 화면으로
  minimizePlayer();
  if(pa && hashId() !== pa.id) location.hash = pa.id;
};
$("#pPrev").onclick = () => step(-1);
$("#pNext").onclick = () => step(1);
$("#pToggle").onclick = togglePlay;
$("#pShuf").onclick = () => setShuffle(!shuffle);
// 미니 플레이어 버튼
$("#mOpen").onclick = () => { if(idx >= 0) showPlayer(); };          // 곡이 있을 때만 재생 화면 열기
$("#mToggle").onclick = () => { if(idx < 0) playFeatured(); else togglePlay(); };   // 곡이 없으면 추천 곡 재생
$("#mPrev").onclick = () => step(-1);
$("#mNext").onclick = () => step(1);
$("#mShuf").onclick = () => setShuffle(!shuffle);
$("#mClose").onclick = stopPlayer;
$("#pBar").addEventListener("input", e => { dragging = true; setBar(+e.target.value);
  if(yt && yt.getDuration){ const tt = yt.getDuration() * e.target.value / 1000; $("#pCur").textContent = fmt(tt); } });
$("#pBar").addEventListener("change", e => { dragging = false;
  if(yt && yt.seekTo){ const tt = yt.getDuration() * e.target.value / 1000; yt.seekTo(tt, true); } });
document.addEventListener("keydown", e => { if(e.key==="Escape") minimizePlayer(); });
setShuffle(shuffle);   // 저장돼 있던 셔플 상태를 버튼에 표시


/* --- 추천 곡: 사이트에 들어올 때마다 모든 앨범의 곡 중 하나를 랜덤으로 --- */
let feat = null;
function pickFeatured(){
  const all = [];
  albums.forEach(a => a.tracks.forEach(t => all.push({ a, t })));
  const playable = all.filter(x => ytId(x.t.url));            // 유튜브 링크가 있는 곡 중에서 고름
  const pool = playable.length ? playable : all;
  if(!pool.length) return;
  feat = pool[Math.floor(Math.random() * pool.length)];
  $("#featTitle").textContent = site.recTitle || "Recommended Song";
  $("#featSub").textContent = `${feat.t.t} — ${artistOf(feat.t, feat.a)}  ·  ${feat.a.title}`;
  const img = feat.t.img || feat.a.cover;                    // 사진 전체가 보이도록 사진만 사용 (없으면 색 그라데이션)
  $("#featImg").style.backgroundImage = img ? `url('${img}')` : grad(feat.a.colors);
  $("#feature").hidden = false;
}
let pendingPlay = null;
function playFeatured(){                      // 그 앨범으로 들어가서 그 곡을 재생
  if(!feat) return;
  pendingPlay = feat;
  if(hashId() === feat.a.id) route(); else location.hash = feat.a.id;
}
$("#featPlay").onclick = playFeatured;

/* --- 주소(#앨범id)에 따라 화면 전환 --- */
let wasDetail = false, routeTimer = null;
const jump = y => window.scrollTo({ top: y, behavior: "instant" });
function route(){
    minimizePlayer(); closeRecord();   // 화면을 옮겨도 음악은 미니 플레이어로 계속
  clearTimeout(routeTimer);
  const a = albums.find(x => x.id === hashId());
  const detail = $("#detail"), home = $("#home");

  if(a){                                   // 앨범 들어가기: 아래에서 위로 올라오며 나타남
    home.hidden = true; detail.hidden = false; $("#filters").hidden = true;
    detail.classList.remove("leaving", "enter");
    renderDetail(a);
    jump(0);
    if(pendingPlay && pendingPlay.a === a){          // 추천 곡에서 왔으면 앨범 화면 위에서 바로 재생
      const i = list.indexOf(pendingPlay.t); pendingPlay = null;
      if(i >= 0) openPlayer(i);
    }
    void detail.offsetWidth;               // 애니메이션 다시 시작
    detail.classList.add("enter");
    wasDetail = true;
  } else if(wasDetail){                    // 앨범에서 나가기: 반대로 내려가며 사라진 뒤 목록 표시
    document.title = site.title;
    detail.classList.remove("enter");
    detail.classList.add("leaving");
    routeTimer = setTimeout(() => {
      detail.hidden = true; detail.classList.remove("leaving");
      home.hidden = false; $("#filters").hidden = false;
      home.classList.remove("fadein"); void home.offsetWidth; home.classList.add("fadein");
      jump(listTop());   // 앨범에서 나오면(로고 / ← 목록): 추천 곡부터 보이게
      wasDetail = false;
      onScroll();
    }, 350);
  } else {                                 // 처음 접속
    home.hidden = false; detail.hidden = true; $("#filters").hidden = false;
    document.title = site.title;
    jump(0);
  }
}
window.addEventListener("hashchange", route);

/* --- 첫 화면: 제목/설명/배경 + 스크롤하면 배경이 검정으로 --- */
function applyFont(name, cssVar){
  if(!name) return;
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = "https://fonts.googleapis.com/css2?family=" + encodeURIComponent(name).replace(/%20/g, "+") + "&display=swap";
  document.head.appendChild(link);
  document.documentElement.style.setProperty(cssVar,
    `"${name}", "Apple SD Gothic Neo", "Noto Sans KR", system-ui, sans-serif`);
}
function setupSite(){
  applyFont(site.fontTitle, "--font-title");
  applyFont(site.fontBody, "--font-body");
  document.querySelector(".logo").textContent = site.title;
  $("#pLogo").textContent = site.title;
  $("#rvLogo").textContent = site.title;      // 음반 확대 화면 왼쪽 위 로고: 누르면 뒤로      // 재생 화면 왼쪽 위 로고: 누르면 그 앨범 화면으로
  $("#siteTitle").textContent = site.title;
  $("#recordsTitle").textContent = site.recordsTitle || "Records";   // 음반 탭 큰 제목
  $("#siteDesc").textContent = site.desc;
  const it = document.querySelector(".intro-text");   // 처음 접속할 때만 제목/설명이 밑에서 올라옴
  it.classList.add("rise"); setTimeout(() => it.classList.remove("rise"), 1800);
  $("#homeBg").style.backgroundImage = (site.bg ? `url('${site.bg}'), ` : "") + grad(site.bgColors);
}
function onScroll(){
  const y = window.scrollY, h = window.innerHeight;
  // 스크롤 가능한 길이 안에서 배경이 완전히 검정이 되도록 계산
  const maxScroll = document.documentElement.scrollHeight - h;
  const fadeDist = Math.max(1, Math.min(h * 0.8, maxScroll * 0.8));
  $("#homeBg").style.opacity = Math.max(0, 1 - y / fadeDist);
  $("#introText").style.opacity = Math.max(0, 1 - y / (h * 0.5));
  document.querySelector(".top").classList.toggle("solid", y > h * 0.5);
}
window.addEventListener("scroll", onScroll, {passive:true});
window.addEventListener("resize", onScroll);

function renderTeam(){
  $("#teamGrid").innerHTML = team.map(m => `
    <article class="member">
      <div class="avatar" style="${m.img ? `background-image:url('${m.img}')` : ''}">${m.img ? '' : m.name.charAt(0)}</div>
      <h3>${m.name}</h3>
      <p>${m.role}</p>
    </article>`).join("");
}

setupSite(); renderTeam(); renderFilters(); renderGrid(); renderRecords(); pickFeatured(); route(); onScroll();
