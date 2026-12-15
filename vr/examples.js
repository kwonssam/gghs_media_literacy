/* ═══════════════════════════════════════════════════════════
   웹 VR 수업 · 예제 코드와 프롬프트 틀
   수업 페이지와 VR 제작 스튜디오가 함께 씁니다.
   ═══════════════════════════════════════════════════════════ */

/* 스튜디오에 처음부터 들어 있는 이미지 (코드에서는 이름만 쓰면 됨) */
window.VR_BUILTIN_IMAGES = {
  'grid360.jpg':  { url: 'assets/grid360.jpg',  label: '방향 격자 360 (정면·오른쪽·뒤·왼쪽 표시)' },
  'space360.jpg': { url: 'assets/space360.jpg', label: '우주 360 (별과 성운)' },
  'sea360.jpg':   { url: 'assets/sea360.jpg', w: 1774, h: 887, label: '바닷속 산호초 360 (ChatGPT로 만든 배경)' },
  'cave360.jpg':  { url: 'assets/cave360.jpg', w: 1774, h: 887, label: '해저 동굴 360 (ChatGPT로 만든 배경, 이음매 다듬음)' },
  'living.jpg':        { url: 'assets/living.jpg',        w: 1408, h: 704, label: '모델하우스 거실 · 낮 (Gemini)' },
  'living_night.jpg':  { url: 'assets/living_night.jpg',  w: 1408, h: 704, label: '모델하우스 거실 · 밤 (Gemini)' },
  'living_modern.jpg': { url: 'assets/living_modern.jpg', w: 1408, h: 704, label: '모델하우스 거실 · 모던 (Gemini)' },
  'bedroom.jpg':       { url: 'assets/bedroom.jpg',       w: 1408, h: 704, label: '모델하우스 2층 침실 (Gemini)' },
  'kitchen.jpg':       { url: 'assets/kitchen.jpg',       w: 1408, h: 704, label: '모델하우스 주방 (Gemini)' },
  'terrace.jpg':       { url: 'assets/terrace.jpg',       w: 1408, h: 704, label: '모델하우스 테라스 (Gemini)' },
  'joseon.jpg':     { url: 'assets/topic_joseon.jpg',     w: 1408, h: 704, label: '주제 예시 · 조선 후기 시전 거리 (Gemini)' },
  'gyeongseong.jpg':{ url: 'assets/topic_gyeongseong.jpg',w: 1408, h: 704, label: '주제 예시 · 1920년대 경성 종로 (Gemini)' },
  'tropical.jpg':   { url: 'assets/topic_tropical.jpg',   w: 1408, h: 704, label: '주제 예시 · 열대 우림 수상 가옥 마을 (Gemini)' },
  'coast2100.jpg':  { url: 'assets/topic_coast2100.jpg',  w: 1408, h: 704, label: '주제 예시 · 해안 도시 2100년 (Gemini)' },
  'court.jpg':      { url: 'assets/topic_court.jpg',      w: 1408, h: 704, label: '주제 예시 · 모의 법정 (Gemini)' },
  'subway.jpg':     { url: 'assets/topic_subway.jpg',     w: 1408, h: 704, label: '주제 예시 · 무장애 지하철역 (Gemini)' }
};

window.VR_EXAMPLES = [
  {
    id: 'court', lesson: 3,
    title: '모의 법정 — Gemini가 만든 코드 그대로 (위치 고치기 연습)',
    code:
`<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>모의 법정</title>

<!-- A-Frame 1.8.0 불러오기 -->
<script src="https://aframe.io/releases/1.8.0/aframe.min.js"></script>

<style>
body {
margin: 0;
overflow: hidden;
font-family: sans-serif;
}

/* 화면 위쪽 가운데 안내 글 상자 (기존 유지) */
#guide {
position: fixed;
top: 20px; /* 위치: 화면 위쪽과의 거리 */
left: 50%;
transform: translateX(-50%);
z-index: 100;

width: max-content;
max-width: 85vw;
padding: 12px 20px; /* 크기: 상자 안쪽 여백 */
border-radius: 15px; /* 크기: 모서리의 둥근 정도 */

background: rgba(0, 0, 0, 0.65); /* 색: 반투명 검은색 */
color: white; /* 색: 안내 글자 색 */
font-size: 18px; /* 크기: 안내 글자 크기 */
text-align: center;
line-height: 1.5;

/* 안내 상자 위에서도 화면을 끌 수 있도록 설정 */
pointer-events: none;
}

/* 체험 시작 안내 덮개 (소리를 켜기 위한 화면) */
#start-screen {
position: fixed;
top: 0;
left: 0;
width: 100%;
height: 100%;
background: rgba(0, 0, 0, 0.75); /* 색: 배경 어두운 정도 */
display: flex;
flex-direction: column;
justify-content: center;
align-items: center;
z-index: 200;
color: white;
text-align: center;
}

/* 체험 시작 단추 스타일 */
#start-btn {
margin-top: 15px;
padding: 14px 32px; /* 크기: 단추 안쪽 여백 */
font-size: 20px; /* 크기: 단추 글자 크기 */
font-weight: bold;
color: #111; /* 색: 단추 글자 색 */
background: #ffd54f; /* 색: 단추 배경 색 (노란빛) */
border: none;
border-radius: 30px; /* 크기: 단추 둥근 정도 */
cursor: pointer;
box-shadow: 0 4px 15px rgba(255, 213, 79, 0.4);
}
</style>
</head>

<body>

<!-- 체험 시작 화면 (소리를 내기 위해 처음 한 번 누름) -->
<div id="start-screen">
<div style="font-size: 22px; font-weight: bold;">⚖️ 모의 법정 VR 체험</div>
<div style="font-size: 15px; margin-top: 8px; color: #ddd;">단추를 누르면 소리와 함께 체험이 시작됩니다.</div>
<button id="start-btn">체험 시작</button>
</div>

<!-- 한국어 안내 글 (기존 유지) -->
<div id="guide">
⚖️ 모의 법정 — 화면을 끌어 둘러보세요
</div>

<!-- VR 공간 시작 -->
<a-scene
cursor="rayOrigin: mouse"
raycaster="objects: .clickable">

<!-- 사용할 이미지 불러오기 -->
<a-assets>
<img id="court" src="court.jpg">
</a-assets>

<!--
360도 법정 배경 (기존 유지)
rotation: 그림 가운데가 처음 정면에 보이도록 회전
-->
<a-sky
src="#court"
rotation="0 -90 0">
</a-sky>

<!--
[1] 판사석: 정면 높은 곳
position: 좌우(0), 위아래(1.4로 높게), 앞뒤(-4.5)
radius: 공의 크기(반지름)
color / emissive: 공의 색과 스스로 빛나는 색
animation: 공이 커졌다 작아지는 속도(dur)와 크기
-->
<a-sphere
class="clickable spot"
position="0 1.4 -4.5"
radius="0.22"
color="#ffd54f"
emissive="#ff8f00"
emissive-intensity="0.8"
data-title="👨‍⚖️ 판사석"
data-desc="재판을 진행하고, 양쪽의 주장과 증거를 살펴 최종 판결을 내리는 자리입니다."
animation="property: scale; to: 1.25 1.25 1.25; dir: alternate; dur: 900; loop: true">
</a-sphere>

<!--
[2] 증인석: 정면 바로 앞 (판사석 아래쪽 앞)
position: 좌우(0), 위아래(-0.3), 앞뒤(-2.8)
-->
<a-sphere
class="clickable spot"
position="0 -0.3 -2.8"
radius="0.2"
color="#81c784"
emissive="#2e7d32"
emissive-intensity="0.8"
data-title="🗣️ 증인석"
data-desc="사건을 직접 보거나 겪은 증인이 나와 사실대로 증언하는 자리입니다."
animation="property: scale; to: 1.25 1.25 1.25; dir: alternate; dur: 900; loop: true">
</a-sphere>

<!--
[3] 검사석: 왼쪽
position: 좌우(-3.2로 왼쪽), 위아래(-0.2), 앞뒤(-2.5)
-->
<a-sphere
class="clickable spot"
position="-3.2 -0.2 -2.5"
radius="0.22"
color="#e57373"
emissive="#c62828"
emissive-intensity="0.8"
data-title="⚖️ 검사석"
data-desc="범죄 사실을 밝히고 피고인의 처벌을 구하기 위해 증거를 제시하는 자리입니다."
animation="property: scale; to: 1.25 1.25 1.25; dir: alternate; dur: 900; loop: true">
</a-sphere>

<!--
[4] 변호인석: 오른쪽
position: 좌우(3.2로 오른쪽), 위아래(-0.2), 앞뒤(-2.5)
-->
<a-sphere
class="clickable spot"
position="3.2 -0.2 -2.5"
radius="0.22"
color="#64b5f6"
emissive="#1565c0"
emissive-intensity="0.8"
data-title="🛡️ 변호인석"
data-desc="피고인의 권리를 보호하고 억울한 점이 없도록 변론하는 자리입니다."
animation="property: scale; to: 1.25 1.25 1.25; dir: alternate; dur: 900; loop: true">
</a-sphere>

<!--
관람객의 카메라
position: 관람객의 위치
rotation: 처음 바라보는 방향
wasd-controls: 키보드 이동 끄기
look-controls: 마우스와 터치로 둘러보기
-->
<a-camera
position="0 0 0"
rotation="0 0 0"
wasd-controls="enabled: false"
look-controls="mouseEnabled: true;
touchEnabled: true;
magicWindowTrackingEnabled: false">
</a-camera>

</a-scene>

<script>
// 소리 장치를 담을 변수 (체험 시작을 누른 뒤 켜짐)
let audioCtx = null;

const startScreen = document.getElementById('start-screen');
const startBtn = document.getElementById('start-btn');
const guideBox = document.getElementById('guide');

// 1. '체험 시작' 단추를 눌렀을 때 실행
startBtn.addEventListener('click', function () {
// 소리 장치 켜기
const AudioContext = window.AudioContext || window.webkitAudioContext;
audioCtx = new AudioContext();

// 시작 화면 숨기기
startScreen.style.display = 'none';

// 안내 문구 살짝 바꾸기
guideBox.innerHTML = '⚖️ 모의 법정 — 빛나는 공을 눌러 자리를 살펴보세요';
playDingSound();
});

// 2. 공을 눌렀을 때 맑은 알림음('띵~')을 코드로 만드는 함수
function playDingSound() {
if (!audioCtx) return;

const now = audioCtx.currentTime;
const osc = audioCtx.createOscillator(); // 소리 파동 생성기
const gain = audioCtx.createGain(); // 소리 크기 조절기

osc.type = 'sine'; // 부드러운 종소리 느낌의 파형
osc.frequency.setValueAtTime(660, now); // 시작 음 높이 (미)
osc.frequency.exponentialRampToValueAtTime(880, now + 0.12); // 살짝 올라가는 음 (라)

gain.gain.setValueAtTime(0.25, now); // 소리 크기 (0.0 ~ 1.0)
gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45); // 서서히 작아지는 속도(0.45초)

osc.connect(gain);
gain.connect(audioCtx.destination);

osc.start(now);
osc.stop(now + 0.45);
}

// 3. 법정의 4개 공에 클릭 이벤트 연결
const spots = document.querySelectorAll('.spot');
spots.forEach(function (spot) {
spot.addEventListener('click', function () {
// 눌린 공에 적어둔 이름(data-title)과 설명(data-desc) 가져오기
const title = spot.getAttribute('data-title');
const desc = spot.getAttribute('data-desc');

// 화면 위쪽 안내 상자에 표시하기
guideBox.innerHTML = '<strong>' + title + '</strong><br>' + desc;

// 효과음 재생
playDingSound();
});
});
</script>

</body>
</html>
`
  },
  {
    id: 'start', lesson: 9,
    title: '공식 시작 코드 (A-Frame Introduction)',
    code:
`<!DOCTYPE html>
<html>
  <head>
    <!-- A-Frame 공식 문서 Introduction의 시작 코드 (MIT 라이선스) -->
    <script src="https://aframe.io/releases/1.8.0/aframe.min.js"></script>
  </head>
  <body>
    <a-scene>
      <a-box position="-1 0.5 -3" rotation="0 45 0" color="#4CC3D9"></a-box>
      <a-sphere position="0 1.25 -5" radius="1.25" color="#EF2D5E"></a-sphere>
      <a-cylinder position="1 0.75 -3" radius="0.5" height="1.5" color="#FFC65D"></a-cylinder>
      <a-plane position="0 0 -4" rotation="-90 0 0" width="4" height="4" color="#7BC8A4"></a-plane>
      <a-sky color="#ECECEC"></a-sky>
    </a-scene>
  </body>
</html>
`
  },
  {
    id: 'skeleton', lesson: 9,
    title: 'HTML 뼈대 다섯 부분 (①~⑤)',
    code:
`<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8">
    <title>HTML 뼈대 다섯 부분</title>
    <!-- ① 엔진 불러오기 -->
    <script src="https://aframe.io/releases/1.8.0/aframe.min.js"></script>
  </head>
  <body>
    <!-- ② 3D 세계: cursor가 있어야 누를 수 있고, raycaster는 누를 수 있는 물체(.clickable)를 정함 -->
    <a-scene cursor="rayOrigin: mouse" raycaster="objects: .clickable">

      <!-- ③ 재료 창고: 이미지에 #이름 붙이기 -->
      <a-assets>
        <img id="sea" src="sea360.jpg">
      </a-assets>

      <!-- ④ 배경과 물체 -->
      <a-sky src="#sea" rotation="0 -90 0"></a-sky>
      <a-sphere id="ball" class="clickable" position="0 1.6 -3" radius="0.4" color="#ff9ad8"></a-sphere>

    </a-scene>

    <!-- ⑤ 반응 규칙: 공을 누르면 색이 바뀜 -->
    <script>
      const ball = document.querySelector('#ball');
      ball.addEventListener('click', function () {
        ball.setAttribute('color', '#4fd8ff');
      });
    </script>
  </body>
</html>
`
  },
  {
    id: 'directions', lesson: 9,
    title: '좌표 확인 — 정면 · 오른쪽 · 뒤 · 왼쪽',
    code:
`<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8">
    <script src="https://aframe.io/releases/1.8.0/aframe.min.js"></script>
  </head>
  <body>
    <a-scene>
      <!-- 방향 격자 360 배경 -->
      <a-sky src="grid360.jpg" rotation="0 -90 0"></a-sky>

      <!-- 나는 (0, 1.6, 0)에 서 있어요. 앞쪽이 −Z 방향 -->
      <a-box position="0 1 -3" color="#2f6fe4"></a-box>   <!-- 정면: z = −3 -->
      <a-box position="3 1 0"  color="#05875f"></a-box>   <!-- 오른쪽: x = +3 -->
      <a-box position="0 1 3"  color="#d02b2b"></a-box>   <!-- 뒤: z = +3 -->
      <a-box position="-3 1 0" color="#c56a04"></a-box>   <!-- 왼쪽: x = −3 -->

      <!-- 발밑 표시 (원점) -->
      <a-ring position="0 0.01 0" rotation="-90 0 0" radius-inner="0.25" radius-outer="0.35" color="#16213a"></a-ring>
    </a-scene>
  </body>
</html>
`
  },
  {
    id: 'beacon', lesson: 9,
    title: '도형 조합 — 구조 신호기',
    code:
`<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8">
    <script src="https://aframe.io/releases/1.8.0/aframe.min.js"></script>
  </head>
  <body>
    <a-scene>
      <a-sky src="space360.jpg" rotation="0 -90 0"></a-sky>
      <a-plane rotation="-90 0 0" width="30" height="30" color="#7a3b2e"></a-plane>  <!-- 붉은 행성 바닥 -->

      <!-- 신호기 전체: 이 a-entity의 position만 바꾸면 통째로 움직여요 -->
      <a-entity id="beacon" position="0 0 -3">
        <!-- 안쪽 물체의 position은 '신호기 기준' 위치예요 -->
        <a-cylinder position="0 0.6 0" radius="0.12" height="1.2" color="#94a3b8"></a-cylinder>   <!-- 기둥 -->
        <a-box position="0 1.3 0" width="0.6" height="0.4" depth="0.4" color="#475569"></a-box>   <!-- 본체 -->
        <a-sphere position="0 1.65 0" radius="0.15" color="#f59e0b"></a-sphere>                   <!-- 신호등 -->
        <a-cone position="0 1.95 0" radius-bottom="0.05" radius-top="0" height="0.4" color="#e2e8f0"></a-cone>  <!-- 안테나 -->
      </a-entity>
    </a-scene>
  </body>
</html>
`
  },
  {
    id: 'sea1', lesson: 8,
    title: '바닷속 세계 ① 기본 — 360 배경만',
    code:
`<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>바닷속 세계</title>
  <script src="https://aframe.io/releases/1.8.0/aframe.min.js"></script>
  <style>
    body { margin: 0; font-family: "Noto Sans KR", "Apple SD Gothic Neo", "Malgun Gothic", sans-serif; }
    /* 화면 위 한국어 글 상자 */
    #title { position: fixed; z-index: 10; left: 50%; top: 14px; transform: translateX(-50%); white-space: nowrap;
             background: rgba(4, 30, 48, .82); color: #fff; font-weight: 700; border-radius: 14px; padding: 10px 16px; }
  </style>
</head>
<body>
  <a-scene>
    <!-- 360 배경: 사진 가운데가 정면에 오게 -90도 돌림 -->
    <a-sky src="sea360.jpg" rotation="0 -90 0"></a-sky>

    <!-- 관람객의 눈 (눈높이 1.6m) -->
    <a-entity camera position="0 1.6 0" look-controls></a-entity>
  </a-scene>

  <!-- 화면 위 글 상자 (한국어는 a-text 대신 HTML로) -->
  <div id="title">🌊 바닷속 세계 — 화면을 끌어 둘러보세요</div>
</body>
</html>
`
  },
  {
    id: 'sea2', lesson: 8,
    title: '바닷속 세계 ② 확장 — 움직임 + 소리',
    code:
`<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>바닷속 세계</title>
  <script src="https://aframe.io/releases/1.8.0/aframe.min.js"></script>
  <style>
    body { margin: 0; font-family: "Noto Sans KR", "Apple SD Gothic Neo", "Malgun Gothic", sans-serif; }
    /* 화면 위 한국어 글 상자 */
    .box { position: fixed; z-index: 10; background: rgba(4, 30, 48, .82); color: #fff; border-radius: 14px; padding: 10px 16px; }
    #title { left: 50%; top: 14px; transform: translateX(-50%); font-weight: 700; white-space: nowrap; }
    #start { position: fixed; inset: 0; z-index: 20; display: grid; place-items: center; background: rgba(2, 20, 34, .7); color: #fff; text-align: center; }
    #start button { font-size: 20px; font-weight: 700; border: none; border-radius: 14px; padding: 14px 28px; background: #22a6d6; color: #fff; }
  </style>
</head>
<body>
  <!-- 안개(fog)로 멀리 있는 물체가 물속처럼 흐려 보이게 -->
  <a-scene fog="type: exponential; color: #0b4a6b; density: 0.06">

    <!-- 360 배경: 사진 가운데가 정면에 오게 -90도 돌림 / 안개에 가려지지 않게 material-fog="false" -->
    <a-sky src="sea360.jpg" rotation="0 -90 0" material-fog="false"></a-sky>

    <!-- 물속 빛: 푸른 환경광 + 위에서 비치는 빛 -->
    <a-light type="ambient" color="#7fc8e8" intensity="0.8"></a-light>
    <a-light type="directional" color="#bff4ff" intensity="0.7" position="0 5 1"></a-light>

    <!-- 관람객의 눈 (눈높이 1.6m) -->
    <a-entity camera position="0 1.6 0" look-controls></a-entity>

    <!-- 물고기 떼: 가운데 빈 물체를 돌리면 매달린 물고기가 내 주위를 돌아요 (dur = 한 바퀴 시간, 클수록 느림) -->
    <a-entity id="school1" position="0 2.2 0" animation="property: rotation; to: 0 360 0; dur: 24000; loop: true; easing: linear"></a-entity>
    <a-entity id="school2" position="0 1.1 0" animation="property: rotation; to: 0 -360 0; dur: 32000; loop: true; easing: linear"></a-entity>

    <!-- 해파리 2마리: 위아래로 천천히 떠다님 -->
    <a-entity position="-1.6 2.4 -3.2"
              animation="property: position; to: -1.6 2.9 -3.2; dir: alternate; loop: true; dur: 3200; easing: easeInOutSine">
      <a-sphere radius="0.35" scale="1 0.7 1" color="#ff9ad8" opacity="0.75" material="emissive: #ff5fbf; emissiveIntensity: 0.5"></a-sphere>
      <a-cylinder position="-0.15 -0.35 0" radius="0.015" height="0.7" color="#ffc4ea" opacity="0.7"></a-cylinder>
      <a-cylinder position="0 -0.4 0.1" radius="0.015" height="0.8" color="#ffc4ea" opacity="0.7"></a-cylinder>
      <a-cylinder position="0.15 -0.35 0" radius="0.015" height="0.7" color="#ffc4ea" opacity="0.7"></a-cylinder>
    </a-entity>
    <a-entity position="1.9 1.7 -4.2"
              animation="property: position; to: 1.9 2.3 -4.2; dir: alternate; loop: true; dur: 4100; easing: easeInOutSine">
      <a-sphere radius="0.28" scale="1 0.7 1" color="#a7f3ff" opacity="0.75" material="emissive: #4fd8ff; emissiveIntensity: 0.5"></a-sphere>
      <a-cylinder position="-0.1 -0.3 0" radius="0.012" height="0.6" color="#d6fbff" opacity="0.7"></a-cylinder>
      <a-cylinder position="0.1 -0.3 0" radius="0.012" height="0.6" color="#d6fbff" opacity="0.7"></a-cylinder>
    </a-entity>

    <!-- 기포: script가 만들어 넣음 -->
    <a-entity id="bubbles"></a-entity>
  </a-scene>

  <!-- 화면 위 글 상자 (한국어는 a-text 대신 HTML로) -->
  <div id="title" class="box">🌊 바닷속 세계 — 화면을 끌어 둘러보세요</div>
  <div id="start"><div><p style="font-size:22px;font-weight:700;margin:0 0 6px">🌊 바닷속 세계</p><p style="margin:0 0 18px">물고기와 해파리가 사는 바닷속을 둘러보세요.</p><button id="startBtn">▶ 체험 시작 (소리 켜짐)</button></div></div>

  <script>
    /* ── 바꿔 볼 값 ── */
    const FISH_PER_SCHOOL = 7;        // 물고기 떼 하나에 몇 마리
    const BUBBLE_COUNT   = 14;        // 기포 개수
    const SOUND_VOLUME   = 0.25;      // 물속 소리 크기 (0 ~ 1)

    /* 물고기 만들기: 몸(늘린 공) + 꼬리(원뿔) */
    function makeFish(parent, count, radius, colors) {
      for (let i = 0; i < count; i++) {
        const a = (i / count) * Math.PI * 2;
        const fish = document.createElement('a-entity');
        fish.setAttribute('position', \`\${Math.cos(a) * radius} \${(Math.random() - 0.5) * 0.6} \${Math.sin(a) * radius}\`);
        fish.setAttribute('rotation', \`0 \${-a * 180 / Math.PI} 0\`);
        const c = colors[i % colors.length];
        fish.innerHTML =
          \`<a-sphere radius="0.14" scale="0.55 0.75 1.6" color="\${c}"></a-sphere>\` +
          \`<a-cone position="0 0 0.27" rotation="90 0 0" radius-bottom="0.1" radius-top="0" height="0.18" color="\${c}"></a-cone>\`;
        parent.appendChild(fish);
      }
    }
    makeFish(document.querySelector('#school1'), FISH_PER_SCHOOL, 4.2, ['#ffb347', '#ffd166']);
    makeFish(document.querySelector('#school2'), FISH_PER_SCHOOL, 5.5, ['#7ee8fa', '#c3f0ff']);

    /* 기포: 바닥에서 위로 올라가는 작은 공 */
    const bubbles = document.querySelector('#bubbles');
    for (let i = 0; i < BUBBLE_COUNT; i++) {
      const x = (Math.random() - 0.5) * 8, z = -1.5 - Math.random() * 5;
      const b = document.createElement('a-sphere');
      b.setAttribute('radius', 0.03 + Math.random() * 0.05);
      b.setAttribute('color', '#e8fbff');
      b.setAttribute('opacity', 0.55);
      b.setAttribute('position', \`\${x} 0 \${z}\`);
      b.setAttribute('animation', \`property: position; to: \${x} 4.5 \${z}; dur: \${4000 + Math.random() * 3000}; delay: \${Math.random() * 4000}; loop: true; easing: linear\`);
      bubbles.appendChild(b);
    }

    /* 물속 소리: 소리 파일 없이 코드로 만든 소리 (낮게 웅웅거리는 물소리 + 가끔 뽀글 소리) */
    function startSound() {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const master = ctx.createGain(); master.gain.value = SOUND_VOLUME; master.connect(ctx.destination);
      const len = ctx.sampleRate * 2, buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
      let last = 0;
      for (let i = 0; i < len; i++) { last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02; d[i] = last * 3.5; }
      const noise = ctx.createBufferSource(); noise.buffer = buf; noise.loop = true;
      const low = ctx.createBiquadFilter(); low.type = 'lowpass'; low.frequency.value = 380;
      noise.connect(low).connect(master); noise.start();
      (function blip() {
        const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime;
        o.frequency.setValueAtTime(300 + Math.random() * 300, t);
        o.frequency.exponentialRampToValueAtTime(900 + Math.random() * 600, t + 0.12);
        g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.15, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.15);
        o.connect(g).connect(master); o.start(t); o.stop(t + 0.16);
        setTimeout(blip, 1200 + Math.random() * 2800);
      })();
    }
    document.querySelector('#startBtn').addEventListener('click', function () {
      document.querySelector('#start').remove();     // 브라우저는 누른 뒤에만 소리를 낼 수 있어요
      startSound();
    });
  </script>
</body>
</html>
`
  },
  {
    id: 'sea3', lesson: 8,
    title: '바닷속 세계 ③ 심화 — 설명 + 장면 이동',
    code:
`<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>바닷속 세계</title>
  <script src="https://aframe.io/releases/1.8.0/aframe.min.js"></script>
  <style>
    body { margin: 0; font-family: "Noto Sans KR", "Apple SD Gothic Neo", "Malgun Gothic", sans-serif; }
    /* 화면 위 한국어 글 상자 */
    .box { position: fixed; z-index: 10; background: rgba(4, 30, 48, .82); color: #fff; border-radius: 14px; padding: 10px 16px; }
    #title { left: 50%; top: 14px; transform: translateX(-50%); font-weight: 700; white-space: nowrap; }
    #info  { left: 50%; bottom: 20px; transform: translateX(-50%); width: min(520px, 90vw); display: none; line-height: 1.6; }
    #info b { color: #9fe7ff; }
    #start { position: fixed; inset: 0; z-index: 20; display: grid; place-items: center; background: rgba(2, 20, 34, .7); color: #fff; text-align: center; }
    #start button { font-size: 20px; font-weight: 700; border: none; border-radius: 14px; padding: 14px 28px; background: #22a6d6; color: #fff; }
    #fade { position: fixed; inset: 0; z-index: 15; background: #021622; opacity: 0; pointer-events: none; transition: opacity .6s; }
  </style>
</head>
<body>
  <!-- 마우스·터치로 누를 수 있게 커서 / 지금 보이는 장면(class="on") 안의 clickable 모양만 누를 수 있게 -->
  <a-scene cursor="rayOrigin: mouse" raycaster="objects: .on .clickable"
           fog="type: exponential; color: #0b4a6b; density: 0.06">

    <!-- 360 배경: 사진 가운데가 정면에 오게 -90도 돌림 / 안개에 가려지지 않게 material-fog="false" -->
    <a-sky id="sky" src="sea360.jpg" rotation="0 -90 0" material-fog="false"></a-sky>

    <!-- 물속 빛: 푸른 환경광 + 위에서 비치는 빛 -->
    <a-light type="ambient" color="#7fc8e8" intensity="0.8"></a-light>
    <a-light type="directional" color="#bff4ff" intensity="0.7" position="0 5 1"></a-light>

    <!-- 관람객의 눈 (눈높이 1.6m) -->
    <a-entity camera position="0 1.6 0" look-controls></a-entity>

    <!-- ══════ 장면 1: 바닷속 ══════ -->
    <a-entity id="sea" class="on">
      <!-- 물고기 떼: 가운데 빈 물체를 돌리면 매달린 물고기가 내 주위를 돌아요 (dur = 한 바퀴 시간, 클수록 느림) -->
      <a-entity id="school1" position="0 2.2 0" animation="property: rotation; to: 0 360 0; dur: 24000; loop: true; easing: linear"></a-entity>
      <a-entity id="school2" position="0 1.1 0" animation="property: rotation; to: 0 -360 0; dur: 32000; loop: true; easing: linear"></a-entity>

      <!-- 해파리 2마리: 위아래로 천천히 떠다님 (누르면 설명)
           묶음(a-entity)은 모양이 없어서 눌리지 않으므로, 모양(a-sphere·a-cylinder)마다 class="clickable" -->
      <a-entity data-info="jelly" position="-1.6 2.4 -3.2"
                animation="property: position; to: -1.6 2.9 -3.2; dir: alternate; loop: true; dur: 3200; easing: easeInOutSine">
        <a-sphere class="clickable" radius="0.35" scale="1 0.7 1" color="#ff9ad8" opacity="0.75" material="emissive: #ff5fbf; emissiveIntensity: 0.5"></a-sphere>
        <a-cylinder class="clickable" position="-0.15 -0.35 0" radius="0.015" height="0.7" color="#ffc4ea" opacity="0.7"></a-cylinder>
        <a-cylinder class="clickable" position="0 -0.4 0.1" radius="0.015" height="0.8" color="#ffc4ea" opacity="0.7"></a-cylinder>
        <a-cylinder class="clickable" position="0.15 -0.35 0" radius="0.015" height="0.7" color="#ffc4ea" opacity="0.7"></a-cylinder>
      </a-entity>
      <a-entity data-info="jelly" position="1.9 1.7 -4.2"
                animation="property: position; to: 1.9 2.3 -4.2; dir: alternate; loop: true; dur: 4100; easing: easeInOutSine">
        <a-sphere class="clickable" radius="0.28" scale="1 0.7 1" color="#a7f3ff" opacity="0.75" material="emissive: #4fd8ff; emissiveIntensity: 0.5"></a-sphere>
        <a-cylinder class="clickable" position="-0.1 -0.3 0" radius="0.012" height="0.6" color="#d6fbff" opacity="0.7"></a-cylinder>
        <a-cylinder class="clickable" position="0.1 -0.3 0" radius="0.012" height="0.6" color="#d6fbff" opacity="0.7"></a-cylinder>
      </a-entity>

      <!-- 해저 동굴 입구: 빛나는 고리 + 안쪽 막(가운데를 눌러도 되게)을 누르면 장면 2로 이동 -->
      <a-entity data-go="cave" position="2.2 1.4 -4" rotation="0 -29 0"
                animation="property: scale; to: 1.12 1.12 1.12; dir: alternate; loop: true; dur: 900">
        <a-torus class="clickable" radius="0.7" radius-tubular="0.06" color="#7ff5ff" material="emissive: #3fe0ff; emissiveIntensity: 0.9"></a-torus>
        <a-circle class="clickable" radius="0.66" color="#7ff5ff" opacity="0.25"></a-circle>
      </a-entity>
    </a-entity>

    <!-- ══════ 장면 2: 해저 동굴 (처음엔 숨김) ══════ -->
    <a-entity id="cave" visible="false">
      <!-- 빛나는 생물: 반짝이며 커졌다 작아짐 -->
      <a-sphere class="clickable" data-info="glow" position="0.5 2.3 -3.2" radius="0.18" color="#8affd6" material="emissive: #3dffc0; emissiveIntensity: 1"
                animation="property: scale; to: 1.4 1.4 1.4; dir: alternate; loop: true; dur: 1400"></a-sphere>
      <a-sphere class="clickable" data-info="glow" position="1.9 1.5 -3.8" radius="0.14" color="#8affd6" material="emissive: #3dffc0; emissiveIntensity: 1"
                animation="property: scale; to: 1.4 1.4 1.4; dir: alternate; loop: true; dur: 1800"></a-sphere>
      <!-- 돌아가기 고리 -->
      <a-entity data-go="sea" position="-2.2 1.4 -4" rotation="0 29 0"
                animation="property: scale; to: 1.12 1.12 1.12; dir: alternate; loop: true; dur: 900">
        <a-torus class="clickable" radius="0.6" radius-tubular="0.05" color="#ffe28a" material="emissive: #ffc93d; emissiveIntensity: 0.9"></a-torus>
        <a-circle class="clickable" radius="0.56" color="#ffe28a" opacity="0.25"></a-circle>
      </a-entity>
    </a-entity>

    <!-- 기포: 장면과 상관없이 늘 올라옴 (script가 만들어 넣음) -->
    <a-entity id="bubbles"></a-entity>
  </a-scene>

  <!-- 화면 위 글 상자 (한국어는 a-text 대신 HTML로) -->
  <div id="title" class="box">🌊 바닷속 세계 — 화면을 끌어 둘러보세요</div>
  <div id="info" class="box"></div>
  <div id="fade"></div>
  <div id="start"><div><p style="font-size:22px;font-weight:700;margin:0 0 6px">🌊 바닷속 세계</p><p style="margin:0 0 18px">해파리를 누르면 설명이, 빛나는 고리를 누르면 다른 곳으로 갑니다.</p><button id="startBtn">▶ 체험 시작 (소리 켜짐)</button></div></div>

  <script>
    /* ── 바꿔 볼 값 ── */
    const FISH_PER_SCHOOL = 7;        // 물고기 떼 하나에 몇 마리
    const BUBBLE_COUNT   = 14;        // 기포 개수
    const SOUND_VOLUME   = 0.25;      // 물속 소리 크기 (0 ~ 1)

    /* 설명 상자에 나올 글 */
    const INFO = {
      jelly: '<b>해파리</b> — 몸의 대부분이 물로 이루어져 있고, 촉수로 먹이를 잡아요.',
      fish:  '<b>물고기 떼</b> — 여러 마리가 함께 움직이면 큰 물고기에게 덜 잡혀요.',
      glow:  '<b>빛을 내는 생물</b> — 깊은 바다에는 스스로 빛을 내는 생물이 많아요.'
    };
    const SCENE_TITLE = { sea: '🌊 바닷속 세계 — 화면을 끌어 둘러보세요', cave: '🕳️ 해저 동굴 — 노란 고리를 누르면 돌아가요' };

    /* 물고기 만들기: 몸(늘린 공) + 꼬리(원뿔) */
    function makeFish(parent, count, radius, colors) {
      for (let i = 0; i < count; i++) {
        const a = (i / count) * Math.PI * 2;
        const fish = document.createElement('a-entity');
        fish.dataset.info = 'fish';
        fish.setAttribute('position', \`\${Math.cos(a) * radius} \${(Math.random() - 0.5) * 0.6} \${Math.sin(a) * radius}\`);
        fish.setAttribute('rotation', \`0 \${-a * 180 / Math.PI} 0\`);
        const c = colors[i % colors.length];
        fish.innerHTML =
          \`<a-sphere class="clickable" radius="0.14" scale="0.55 0.75 1.6" color="\${c}"></a-sphere>\` +
          \`<a-cone class="clickable" position="0 0 0.27" rotation="90 0 0" radius-bottom="0.1" radius-top="0" height="0.18" color="\${c}"></a-cone>\`;
        parent.appendChild(fish);
      }
    }
    makeFish(document.querySelector('#school1'), FISH_PER_SCHOOL, 4.2, ['#ffb347', '#ffd166']);
    makeFish(document.querySelector('#school2'), FISH_PER_SCHOOL, 5.5, ['#7ee8fa', '#c3f0ff']);

    /* 기포: 바닥에서 위로 올라가는 작은 공 */
    const bubbles = document.querySelector('#bubbles');
    for (let i = 0; i < BUBBLE_COUNT; i++) {
      const x = (Math.random() - 0.5) * 8, z = -1.5 - Math.random() * 5;
      const b = document.createElement('a-sphere');
      b.setAttribute('radius', 0.03 + Math.random() * 0.05);
      b.setAttribute('color', '#e8fbff');
      b.setAttribute('opacity', 0.55);
      b.setAttribute('position', \`\${x} 0 \${z}\`);
      b.setAttribute('animation', \`property: position; to: \${x} 4.5 \${z}; dur: \${4000 + Math.random() * 3000}; delay: \${Math.random() * 4000}; loop: true; easing: linear\`);
      bubbles.appendChild(b);
    }

    /* 누르면: 설명 보이기 / 다른 장면으로 이동 */
    const info = document.querySelector('#info');
    let infoTimer;
    document.querySelector('a-scene').addEventListener('click', function (e) {
      const el = e.target.closest('[data-info],[data-go]');
      if (!el) return;
      if (el.dataset.info) {
        info.innerHTML = INFO[el.dataset.info];
        info.style.display = 'block';
        clearTimeout(infoTimer);
        infoTimer = setTimeout(() => info.style.display = 'none', 5000);
      }
      if (el.dataset.go) goTo(el.dataset.go);
    });

    function goTo(name) {
      const fade = document.querySelector('#fade');
      fade.style.opacity = 1;                       // 화면을 어둡게
      setTimeout(function () {
        const sky = document.querySelector('#sky');
        sky.setAttribute('src', name === 'cave' ? 'cave360.jpg' : 'sea360.jpg');
        sky.setAttribute('rotation', name === 'cave' ? '0 90 0' : '0 -90 0');   // 동굴은 빛나는 벽 쪽이 정면에 오게
        ['sea', 'cave'].forEach(function (id) {       // 고른 장면만 보이고 눌리게
          const g = document.querySelector('#' + id);
          g.setAttribute('visible', id === name);
          g.classList.toggle('on', id === name);
        });
        document.querySelector('#title').textContent = SCENE_TITLE[name];
        info.style.display = 'none';
        fade.style.opacity = 0;                     // 다시 밝게
      }, 600);
    }

    /* 물속 소리: 소리 파일 없이 코드로 만든 소리 (낮게 웅웅거리는 물소리 + 가끔 뽀글 소리) */
    function startSound() {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const master = ctx.createGain(); master.gain.value = SOUND_VOLUME; master.connect(ctx.destination);
      const len = ctx.sampleRate * 2, buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
      let last = 0;
      for (let i = 0; i < len; i++) { last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02; d[i] = last * 3.5; }
      const noise = ctx.createBufferSource(); noise.buffer = buf; noise.loop = true;
      const low = ctx.createBiquadFilter(); low.type = 'lowpass'; low.frequency.value = 380;
      noise.connect(low).connect(master); noise.start();
      (function blip() {
        const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime;
        o.frequency.setValueAtTime(300 + Math.random() * 300, t);
        o.frequency.exponentialRampToValueAtTime(900 + Math.random() * 600, t + 0.12);
        g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.15, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.15);
        o.connect(g).connect(master); o.start(t); o.stop(t + 0.16);
        setTimeout(blip, 1200 + Math.random() * 2800);
      })();
    }
    document.querySelector('#startBtn').addEventListener('click', function () {
      document.querySelector('#start').remove();     // 브라우저는 누른 뒤에만 소리를 낼 수 있어요
      startSound();
    });
  </script>
</body>
</html>
`
  },
  {
    id: 'mh1', lesson: 0,
    title: '모델하우스 ① 기본 — 거실 둘러보기',
    code:
`<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>바다가 보이는 나의 드림하우스</title>

<!-- A-Frame 1.8.0 불러오기 -->
<script src="https://aframe.io/releases/1.8.0/aframe.min.js"></script>

<style>
body {
margin: 0;
overflow: hidden;
font-family: sans-serif;
}

/* 화면 위쪽 가운데 안내 글 상자 */
#guide {
position: fixed;
top: 20px; /* 위치: 화면 위쪽과의 거리 */
left: 50%;
transform: translateX(-50%);
z-index: 100;

width: max-content;
max-width: 85vw;
padding: 12px 20px; /* 크기: 상자 안쪽 여백 */
border-radius: 15px; /* 크기: 모서리의 둥근 정도 */

background: rgba(0, 0, 0, 0.65); /* 색: 반투명 검은색 */
color: white; /* 색: 안내 글자 색 */
font-size: 18px; /* 크기: 안내 글자 크기 */
text-align: center;
line-height: 1.5;

/* 안내 상자 위에서도 화면을 끌 수 있도록 설정 */
pointer-events: none;
}
</style>
</head>

<body>

<!-- 한국어 안내 글 -->
<div id="guide">
🏠 바다가 보이는 드림하우스 · 거실 — 화면을 끌어 둘러보세요
</div>

<!-- VR 공간 시작 -->
<a-scene
cursor="rayOrigin: mouse"
raycaster="objects: .clickable">

<!-- 사용할 이미지 불러오기 -->
<a-assets>
<img id="living" src="living.jpg">
</a-assets>

<!--
360도 거실 배경
rotation: 그림 가운데가 처음 정면에 보이도록 회전
-->
<a-sky
src="#living"
rotation="0 -90 0">
</a-sky>

<!--
관람객의 카메라
position: 관람객의 위치
rotation: 처음 바라보는 방향
wasd-controls: 키보드 이동 끄기
look-controls: 마우스와 터치로 둘러보기
-->
<a-camera
position="0 0 0"
rotation="0 0 0"
wasd-controls="enabled: false"
look-controls="mouseEnabled: true;
touchEnabled: true;
magicWindowTrackingEnabled: false">
</a-camera>

</a-scene>

</body>
</html>
`
  },
  {
    id: 'mh2', lesson: 0,
    title: '모델하우스 ② 확장 — 낮 · 밤 · 모던 비교',
    code:
`<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>바다가 보이는 나의 드림하우스</title>

<!-- A-Frame 1.8.0 불러오기 -->
<script src="https://aframe.io/releases/1.8.0/aframe.min.js"></script>

<style>
body {
margin: 0;
overflow: hidden;
font-family: sans-serif;
}

/* 화면 위쪽 가운데 안내 글 상자 */
#guide {
position: fixed;
top: 20px; /* 위치: 화면 위쪽과의 거리 */
left: 50%;
transform: translateX(-50%);
z-index: 100;

width: max-content;
max-width: 85vw;
padding: 12px 20px; /* 크기: 상자 안쪽 여백 */
border-radius: 15px; /* 크기: 모서리의 둥근 정도 */

background: rgba(0, 0, 0, 0.65); /* 색: 반투명 검은색 */
color: white; /* 색: 안내 글자 색 */
font-size: 18px; /* 크기: 안내 글자 크기 */
text-align: center;
line-height: 1.5;

/* 안내 상자 위에서도 화면을 끌 수 있도록 설정 */
pointer-events: none;
}

/* ★ 추가: 화면 아래쪽 가운데 단추 모음 */
#styleMenu {
position: fixed;
bottom: 25px; /* 위치: 화면 아래쪽과의 거리 */
left: 50%;
transform: translateX(-50%);
z-index: 100;

display: flex;
gap: 10px; /* 크기: 단추 사이의 간격 */
padding: 10px; /* 크기: 메뉴 안쪽 여백 */
border-radius: 15px;

background: rgba(0, 0, 0, 0.5); /* 색: 메뉴 배경색 */
}

/* ★ 추가: 배경 변경 단추 디자인 */
.style-button {
padding: 12px 18px; /* 크기: 단추 안쪽 여백 */
font-size: 16px; /* 크기: 단추 글자 크기 */
font-weight: bold;
white-space: nowrap;

border: none;
border-radius: 10px;

background-color: #333333; /* 색: 일반 단추 색 */
color: white; /* 색: 단추 글자 색 */

cursor: pointer;
touch-action: manipulation;
}

/* ★ 추가: 현재 선택한 단추의 디자인 */
.style-button.active {
background-color: #2563eb; /* 색: 선택한 단추 색 */
color: white;
}
</style>
</head>

<body>

<!-- 한국어 안내 글 -->
<div id="guide">
🏠 바다가 보이는 드림하우스 · 거실 — 화면을 끌어 둘러보세요
</div>

<!-- ★ 추가: 배경 변경 단추 3개 -->
<div id="styleMenu">

<button
type="button"
class="style-button active"
aria-pressed="true"
onclick="changeRoom('living', this)">
낮
</button>

<button
type="button"
class="style-button"
aria-pressed="false"
onclick="changeRoom('livingNight', this)">
밤
</button>

<button
type="button"
class="style-button"
aria-pressed="false"
onclick="changeRoom('livingModern', this)">
모던 스타일
</button>

</div>

<!-- VR 공간 시작 -->
<a-scene
cursor="rayOrigin: mouse"
raycaster="objects: .clickable">

<!-- 사용할 이미지 불러오기 -->
<a-assets>
<img id="living" src="living.jpg">

<!-- ★ 추가: 밤과 모던 스타일 이미지 -->
<img id="livingNight" src="living_night.jpg">
<img id="livingModern" src="living_modern.jpg">
</a-assets>

<!--
360도 거실 배경
rotation: 그림 가운데가 처음 정면에 보이도록 회전
★ 추가: 배경을 변경하기 위한 id="roomSky"
-->
<a-sky
id="roomSky"
src="#living"
rotation="0 -90 0">
</a-sky>

<!--
관람객의 카메라
position: 관람객의 위치
rotation: 처음 바라보는 방향
wasd-controls: 키보드 이동 끄기
look-controls: 마우스와 터치로 둘러보기
-->
<a-camera
position="0 0 0"
rotation="0 0 0"
wasd-controls="enabled: false"
look-controls="mouseEnabled: true;
touchEnabled: true;
magicWindowTrackingEnabled: false">
</a-camera>

</a-scene>

<!-- ★ 추가: 배경을 변경하는 자바스크립트 -->
<script>
function changeRoom(imageId, selectedButton) {

// 1. 360도 배경 찾기
const sky = document.getElementById('roomSky');

// 2. 선택한 이미지로 배경 바꾸기
// 배경의 회전 각도와 카메라 방향은 바꾸지 않음
sky.setAttribute('src', '#' + imageId);

// 3. 모든 단추 찾기
const buttons = document.querySelectorAll('.style-button');

// 4. 모든 단추의 선택 표시 없애기
buttons.forEach(function(button) {
button.classList.remove('active');
button.setAttribute('aria-pressed', 'false');
});

// 5. 지금 누른 단추만 선택 색으로 바꾸기
selectedButton.classList.add('active');
selectedButton.setAttribute('aria-pressed', 'true');
}
</script>

</body>
</html>
`
  },
  {
    id: 'mh3', lesson: 0,
    title: '모델하우스 ③ 심화 — 공간 이동 + 설명',
    code:
`<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>바다가 보이는 나의 드림하우스</title>

<!-- A-Frame 1.8.0 불러오기 -->
<script src="https://aframe.io/releases/1.8.0/aframe.min.js"></script>

<style>
body {
  margin: 0;
  overflow: hidden;
  font-family: sans-serif;
}

/* 화면 위쪽 가운데 안내 글 상자 */
#guide {
  position: fixed;
  top: 20px; /* 위치: 화면 위쪽과의 거리 */
  left: 50%;
  transform: translateX(-50%);
  z-index: 100;

  width: max-content;
  max-width: calc(100vw - 440px);
  padding: 12px 20px; /* 크기: 상자 안쪽 여백 */
  border-radius: 15px;

  background: rgba(0, 0, 0, 0.65); /* 색: 안내 상자 */
  color: white;
  font-size: 18px; /* 크기: 안내 글자 */
  text-align: center;
  line-height: 1.5;
  pointer-events: none;
}

/* 이동 원판의 색상 안내 */
#portalGuide {
  font-size: 13px;
  margin-top: 5px;
}

/* 왼쪽 위 미니 평면도 */
#roomMap {
  position: fixed;
  top: 20px; /* 위치: 화면 위쪽과의 거리 */
  left: 20px; /* 위치: 화면 왼쪽과의 거리 */
  z-index: 100;

  width: 160px; /* 크기: 평면도 전체 너비 */
  padding: 10px;
  border-radius: 12px;
  background: rgba(0, 0, 0, 0.65);
}

#mapTitle {
  margin-bottom: 8px;
  text-align: center;
  color: white;
  font-size: 14px;
  font-weight: bold;
}

/* 평면도를 2행 2열로 배치 */
#mapGrid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 6px; /* 크기: 공간 단추 사이 간격 */
}

/* 평면도 공간 단추 */
.room-button {
  min-height: 40px;
  padding: 5px;
  border: 1px solid #888888;
  border-radius: 5px;

  background-color: #333333; /* 색: 일반 공간 단추 */
  color: white;
  font-size: 13px;
  font-weight: bold;
  cursor: pointer;
  touch-action: manipulation;
}

/* 현재 위치한 공간의 단추 */
.room-button.active {
  background-color: #2563eb; /* 색: 현재 공간 */
  border-color: #93c5fd;
}

/* 화면 아래쪽 가운데 스타일 단추 모음 */
#styleMenu {
  position: fixed;
  bottom: 25px; /* 위치: 화면 아래쪽과의 거리 */
  left: 50%;
  transform: translateX(-50%);
  z-index: 100;

  display: flex;
  gap: 10px;
  padding: 10px;
  border-radius: 15px;
  background: rgba(0, 0, 0, 0.5);
}

/* 기존 배경 변경 단추 디자인 */
.style-button {
  padding: 12px 18px;
  font-size: 16px;
  font-weight: bold;
  white-space: nowrap;

  border: none;
  border-radius: 10px;
  background-color: #333333;
  color: white;
  cursor: pointer;
  touch-action: manipulation;
}

/* 현재 선택한 스타일 */
.style-button.active {
  background-color: #2563eb;
  color: white;
}

/* 체험 시작 단추 */
#startButton {
  position: fixed;
  top: 20px;
  right: 20px;
  z-index: 100;

  padding: 12px 16px;
  border: none;
  border-radius: 10px;

  background-color: #059669;
  color: white;
  font-size: 14px;
  font-weight: bold;
  cursor: pointer;
  touch-action: manipulation;
}


/* =========================================
   ★ 이번에 추가: 설명 글 상자 디자인
   ========================================= */

#infoPanel {
  position: fixed;
  bottom: 25px; /* 위치: 화면 아래쪽과의 거리 */
  left: 50%;
  transform: translateX(-50%);
  z-index: 110;

  box-sizing: border-box;
  width: 500px; /* 크기: 설명 상자 너비 */
  max-width: 90vw;
  padding: 18px 20px; /* 크기: 상자 안쪽 여백 */

  border-radius: 15px;
  border: 1px solid #67e8f9; /* 색: 설명 상자 테두리 */

  background: rgba(15, 23, 42, 0.92); /* 색: 설명 상자 배경 */
  color: white;

  box-shadow: 0 0 15px rgba(103, 232, 249, 0.25);

  animation: infoAppear 250ms ease-out;
}

/* 설명 상자를 닫았을 때 숨기기 */
#infoPanel[hidden] {
  display: none;
}

/* 거실에서는 스타일 단추 위에 설명 상자 표시 */
#infoPanel.above-style {
  bottom: 105px; /* 위치: 스타일 메뉴 위쪽 */
}

/* 설명 제목과 닫기 단추를 가로로 배치 */
#infoHeader {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
}

/* 설명 제목 */
#infoTitle {
  margin: 0;
  color: #67e8f9; /* 색: 설명 제목 */
  font-size: 20px; /* 크기: 설명 제목 글자 */
  font-weight: bold;
}

/* 설명 내용 */
#infoText {
  margin: 12px 0 0;
  color: white; /* 색: 설명 내용 */
  font-size: 16px; /* 크기: 설명 내용 글자 */
  line-height: 1.7;
}

/* 설명 상자의 닫기 단추 */
#closeInfoButton {
  padding: 7px 12px;
  border: none;
  border-radius: 7px;

  background-color: #475569; /* 색: 닫기 단추 */
  color: white;
  font-size: 13px;
  font-weight: bold;
  white-space: nowrap;

  cursor: pointer;
  touch-action: manipulation;
}

/* 설명 상자가 부드럽게 나타나는 효과 */
@keyframes infoAppear {
  from {
    opacity: 0;
    transform: translate(-50%, 10px);
  }

  to {
    opacity: 1;
    transform: translate(-50%, 0);
  }
}


/* 공간 전환 시 화면을 어둡게 만드는 검은 막 */
#fadeScreen {
  position: fixed;
  inset: 0;
  z-index: 200;

  background-color: black;
  opacity: 0;
  pointer-events: none;

  transition: opacity 300ms ease-in-out;
}

/* 검은 막이 화면을 덮은 상태 */
#fadeScreen.dark {
  opacity: 1;
  pointer-events: auto;
}

/* 공간 이동 중 단추 중복 입력 방지 */
button:disabled {
  cursor: default;
}

/* 스마트폰 화면에 맞게 크기와 위치 조정 */
@media (max-width: 850px) {

  #roomMap {
    top: 10px;
    left: 10px;
    width: 140px;
    padding: 8px;
  }

  #guide {
    top: 135px;
    max-width: 85vw;
    padding: 8px 12px;
    font-size: 14px;
  }

  #portalGuide {
    font-size: 12px;
  }

  #startButton {
    top: 10px;
    right: 10px;
  }

  .style-button {
    padding: 10px 12px;
    font-size: 14px;
  }

  /* ★ 이번에 추가: 스마트폰 설명 상자 크기 */
  #infoPanel {
    padding: 12px 15px;
  }

  #infoPanel.above-style {
    bottom: 95px;
  }

  #infoTitle {
    font-size: 17px;
  }

  #infoText {
    font-size: 14px;
  }

}
</style>
</head>

<body>

<!-- 한국어 안내 글 -->
<div id="guide" aria-live="polite">

  <div id="guideText">
    🏠 바다가 보이는 드림하우스 · 거실
    — 화면을 끌어 둘러보세요
  </div>

  <div id="portalGuide"></div>

</div>


<!-- 왼쪽 위 미니 평면도 -->
<div id="roomMap">

  <div id="mapTitle">🏠 공간 이동</div>

  <div id="mapGrid">

    <button
      type="button"
      class="room-button active"
      data-room="living"
      aria-pressed="true"
      onclick="moveRoom('living')">
      거실
    </button>

    <button
      type="button"
      class="room-button"
      data-room="bedroom"
      aria-pressed="false"
      onclick="moveRoom('bedroom')">
      2층 침실
    </button>

    <button
      type="button"
      class="room-button"
      data-room="kitchen"
      aria-pressed="false"
      onclick="moveRoom('kitchen')">
      주방
    </button>

    <button
      type="button"
      class="room-button"
      data-room="terrace"
      aria-pressed="false"
      onclick="moveRoom('terrace')">
      테라스
    </button>

  </div>

</div>


<!-- 소리 재생을 허용하는 체험 시작 단추 -->
<button
  type="button"
  id="startButton"
  onclick="startExperience()">
  ▶ 체험 시작
</button>


<!-- 기존 거실 스타일 변경 단추 -->
<div id="styleMenu">

  <button
    type="button"
    class="style-button active"
    aria-pressed="true"
    onclick="changeRoom('living', this)">
    낮
  </button>

  <button
    type="button"
    class="style-button"
    aria-pressed="false"
    onclick="changeRoom('livingNight', this)">
    밤
  </button>

  <button
    type="button"
    class="style-button"
    aria-pressed="false"
    onclick="changeRoom('livingModern', this)">
    모던 스타일
  </button>

</div>


<!-- ★ 이번에 추가: 설명 글 상자 -->
<!-- 처음에는 hidden 속성으로 숨겨 둠 -->
<div id="infoPanel" hidden aria-live="polite">

  <div id="infoHeader">

    <h2 id="infoTitle">설명 제목</h2>

    <button
      type="button"
      id="closeInfoButton"
      onclick="closeInfo()">
      ✕ 닫기
    </button>

  </div>

  <p id="infoText">설명 내용</p>

</div>


<!-- 화면 전환용 검은 막 -->
<div id="fadeScreen"></div>


<!-- VR 공간 시작 -->
<a-scene
  id="vrScene"
  cursor="rayOrigin: mouse"
  raycaster="objects: .clickable">

  <!-- 사용할 이미지 불러오기 -->
  <a-assets>

    <!-- 거실 이미지 -->
    <img id="living" src="living.jpg">
    <img id="livingNight" src="living_night.jpg">
    <img id="livingModern" src="living_modern.jpg">

    <!-- 다른 공간 이미지 -->
    <img id="bedroom" src="bedroom.jpg">
    <img id="kitchen" src="kitchen.jpg">
    <img id="terrace" src="terrace.jpg">

  </a-assets>


  <!-- 360도 공간 배경 -->
  <a-sky
    id="roomSky"
    src="#living"
    rotation="0 -90 0">
  </a-sky>


  <!-- 공간 이동 원판을 넣는 묶음 -->
  <a-entity id="portalGroup"></a-entity>


  <!-- ★ 이번에 추가: 설명 공을 넣는 묶음 -->
  <!-- 클릭 기능은 묶음이 아닌 a-sphere에 직접 적용 -->
  <a-entity id="infoGroup"></a-entity>


  <!-- 관람객의 카메라 -->
  <a-camera
    position="0 0 0"
    rotation="0 0 0"
    wasd-controls="enabled: false"
    look-controls="mouseEnabled: true;
                   touchEnabled: true;
                   magicWindowTrackingEnabled: false">
  </a-camera>

</a-scene>


<script>

/* =========================================
   1. 직접 수정하는 설정 모음
   ========================================= */

/*
  position: "X Y Z"

  X: 좌우 위치
     음수 = 왼쪽 / 양수 = 오른쪽

  Y: 높이
     음수 = 아래쪽 / 양수 = 위쪽

  Z: 앞뒤 위치
     음수 = 앞쪽 / 양수 = 뒤쪽
*/


/* 기존 공간 이동 원판의 위치 설정
   ✏️ 실제 사진을 보며 문·계단 쪽 바닥으로 옮긴 값 */
const ROOM_LINKS = {

  // 거실에 있는 이동 원판
  living: [
    { to: 'bedroom', position: '1.1 -1.3 2.0' },
    { to: 'kitchen', position: '-1.1 -1.3 2.0' },
    { to: 'terrace', position: '-2.2 -1.3 -0.6' }
  ],

  // 2층 침실에 있는 이동 원판
  bedroom: [
    { to: 'living', position: '-0.5 -1.3 2.2' },
    { to: 'kitchen', position: '-1.5 -1.3 1.8' },
    { to: 'terrace', position: '0.5 -1.3 2.2' }
  ],

  // 주방에 있는 이동 원판
  kitchen: [
    { to: 'living', position: '-0.6 -1.3 2.2' },
    { to: 'bedroom', position: '-1.8 -1.3 1.5' },
    { to: 'terrace', position: '1.1 -1.3 2.0' }
  ],

  // 테라스에 있는 이동 원판
  terrace: [
    { to: 'living', position: '2.3 -1.3 -0.2' },
    { to: 'bedroom', position: '2.1 -1.3 1.0' },
    { to: 'kitchen', position: '1.2 -1.3 2.0' }
  ]

};


/* =========================================
   ★ 이번에 추가: 공간별 설명 지점 설정

   position: 설명 공의 위치
   title: 설명 제목
   text: 설명 내용

   아래 부분을 직접 수정하면
   설명 공의 위치와 글을 바꿀 수 있음
   ========================================= */

const ROOM_DESCRIPTIONS = {

  // 거실 설명 지점 2개
  living: [

    {
      position: '0.0 2.0 -2.2', // 위치: 서까래 천장 설명 공
      title: '높은 서까래 천장',
      text: '천장이 높아 실제보다 넓게 느껴져요'
    },

    {
      position: '-2.9 0.3 -0.8', // 위치: 바다 전망 창 설명 공
      title: '바다 전망 창',
      text: '소파에 앉아 바다를 볼 수 있게 창을 크게 냈어요'
    }

  ],

  // 2층 침실 설명 지점 2개
  bedroom: [

    {
      position: '1.5 -0.0 -2.6', // 위치: 둥근 창 설명 공
      title: '둥근 창',
      text: '누워서도 바다가 보이도록 침대 옆에 냈어요'
    },

    {
      position: '2.4 -0.5 1.8', // 위치: 붙박이 옷장 설명 공
      title: '붙박이 옷장',
      text: '경사진 지붕 아래 공간을 수납으로 썼어요'
    }

  ],

  // 주방 설명 지점 2개
  kitchen: [

    {
      position: '-1.0 -0.9 -2.7', // 위치: 아일랜드 식탁 설명 공
      title: '아일랜드 식탁',
      text: '요리하면서 가족과 마주 볼 수 있어요'
    },

    {
      position: '2.7 -0.6 -1.2', // 위치: 창가 싱크대 설명 공
      title: '창가 싱크대',
      text: '설거지하면서 바다를 볼 수 있어요'
    }

  ],

  // 테라스 설명 지점 2개
  terrace: [

    {
      position: '-0.0 1.3 -2.7', // 위치: 나무 퍼골라 설명 공
      title: '나무 퍼골라',
      text: '햇빛을 가려 한낮에도 머물 수 있어요'
    },

    {
      position: '-2.8 -0.6 -1.0', // 위치: 유리 난간 설명 공
      title: '유리 난간',
      text: '앉아서도 바다 전망이 가리지 않아요'
    }

  ]

};


/* 공간 이름과 이동 원판 색상 */
const ROOM_INFO = {

  living: {
    name: '거실',
    color: '#60a5fa' // 색: 하늘색 원판
  },

  bedroom: {
    name: '2층 침실',
    color: '#c084fc' // 색: 보라색 원판
  },

  kitchen: {
    name: '주방',
    color: '#fbbf24' // 색: 노란색 원판
  },

  terrace: {
    name: '테라스',
    color: '#34d399' // 색: 초록색 원판
  }

};


/* 기존 이동 원판의 크기와 밝기 */
const PORTAL_RADIUS = 0.4; // 크기: 원판 반지름
const PORTAL_OPACITY = 0.85; // 밝기 느낌: 원판 불투명도
const GLOW_SIZE = 1.35; // 크기: 원판 바깥의 빛 효과
const GLOW_OPACITY = 0.25; // 밝기 느낌: 바깥쪽 빛
const PULSE_SPEED = 1000; // 속도: 빛의 반복 시간(ms)


/* ★ 이번에 추가: 설명 공 디자인 설정 */
const INFO_RADIUS = 0.13; // 크기: 설명 공 반지름
const INFO_COLOR = '#67e8f9'; // 색: 설명 공의 하늘색
const INFO_HOVER_COLOR = '#ffffff'; // 색: 마우스를 올렸을 때
const INFO_GLOW_SIZE = 1.65; // 크기: 설명 공 바깥의 빛
const INFO_GLOW_OPACITY = 0.18; // 밝기 느낌: 바깥쪽 빛
const INFO_PULSE_SPEED = 800; // 속도: 빛의 반복 시간(ms)


/* 화면 전환 속도 */
const FADE_TIME = 300; // 속도: 어두워지거나 밝아지는 시간(ms)
const DARK_TIME = 150; // 속도: 어두운 상태 유지 시간(ms)


/* 효과음 설정 */
const SOUND_VOLUME = 0.08; // 크기: 효과음 음량
const SOUND_DURATION = 0.3; // 속도: 효과음 길이(초)



/* =========================================
   2. 현재 공간과 상태를 기억하는 변수
   ========================================= */

// 처음 시작하는 공간은 거실
let currentRoom = 'living';

// 거실에서 마지막으로 선택한 스타일
let livingStyle = 'living';

// 화면 전환 중인지 기억
let isMoving = false;

// VR 공간의 준비 상태
let sceneReady = false;

// 소리 재생 허용 여부
let soundEnabled = false;

// 코드로 소리를 만들기 위한 변수
let audioContext = null;



/* =========================================
   3. 필요한 HTML 요소 찾기
   ========================================= */

const scene = document.getElementById('vrScene');
const sky = document.getElementById('roomSky');
const portalGroup = document.getElementById('portalGroup');

const guideText = document.getElementById('guideText');
const portalGuide = document.getElementById('portalGuide');
const styleMenu = document.getElementById('styleMenu');
const fadeScreen = document.getElementById('fadeScreen');

// ★ 이번에 추가: 설명 기능에 필요한 요소
const infoGroup = document.getElementById('infoGroup');
const infoPanel = document.getElementById('infoPanel');
const infoTitle = document.getElementById('infoTitle');
const infoText = document.getElementById('infoText');

// 설정한 화면 전환 속도 적용
fadeScreen.style.transitionDuration = FADE_TIME + 'ms';



/* =========================================
   4. 체험 시작과 효과음 기능
   ========================================= */

async function startExperience() {

  const startButton = document.getElementById('startButton');

  startButton.disabled = true;

  try {

    // 브라우저에서 소리를 만들 수 있도록 준비
    const AudioClass =
      window.AudioContext || window.webkitAudioContext;

    if (!AudioClass) {
      throw new Error('소리를 지원하지 않는 브라우저입니다.');
    }

    if (!audioContext) {
      audioContext = new AudioClass();
    }

    // 사용자가 시작 단추를 눌렀을 때 소리 활성화
    await audioContext.resume();

    soundEnabled = true;

    // 시작 효과음 재생
    playMoveSound();

    // 체험 시작 단추 숨기기
    startButton.style.display = 'none';

  } catch (error) {

    // 소리가 지원되지 않아도 VR 공간 이동은 가능
    soundEnabled = false;
    startButton.disabled = false;
    startButton.textContent = '🔇 소리 다시 켜기';

    console.warn(error);

  }

}


/* 별도 소리 파일 없이 이동 효과음 만들기 */
function playMoveSound() {

  // 체험 시작 단추를 누르기 전에는 소리가 나지 않음
  if (!soundEnabled ||
      !audioContext ||
      audioContext.state !== 'running') {
    return;
  }

  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();

  const now = audioContext.currentTime;

  // 소리 종류: 부드러운 사인파
  oscillator.type = 'sine';

  // 소리 높이: 440Hz에서 660Hz로 올라감
  oscillator.frequency.setValueAtTime(440, now);

  oscillator.frequency.exponentialRampToValueAtTime(
    660,
    now + SOUND_DURATION
  );

  // 소리 크기: 설정한 음량에서 서서히 작아짐
  gain.gain.setValueAtTime(SOUND_VOLUME, now);

  gain.gain.exponentialRampToValueAtTime(
    0.001,
    now + SOUND_DURATION
  );

  oscillator.connect(gain);
  gain.connect(audioContext.destination);

  oscillator.start(now);
  oscillator.stop(now + SOUND_DURATION);

}



/* =========================================
   5. 기존 3D 이동 원판 만들기
   ========================================= */

function createPortals() {

  // 이전 공간의 이동 원판 모두 제거
  while (portalGroup.firstChild) {
    portalGroup.removeChild(portalGroup.firstChild);
  }

  // 현재 공간에서 이동할 수 있는 장소 가져오기
  const links = ROOM_LINKS[currentRoom];

  links.forEach(function(link) {

    const target = link.to;
    const color = ROOM_INFO[target].color;

    // 원판의 좌표를 숫자로 나누기
    const coords = link.position.trim().split(/\\s+/).map(Number);

    const x = coords[0];
    const y = coords[1];
    const z = coords[2];


    /* 원판 바깥쪽의 빛 효과 */

    const glow = document.createElement('a-circle');

    // 위치: 이동 원판보다 살짝 아래
    glow.setAttribute(
      'position',
      \`\${x} \${y - 0.01} \${z}\`
    );

    // 회전: 바닥에 눕히기
    glow.setAttribute('rotation', '-90 0 0');

    // 크기: 원판보다 조금 크게 만들기
    glow.setAttribute(
      'radius',
      PORTAL_RADIUS * GLOW_SIZE
    );

    // 색: 이동할 공간의 색상
    glow.setAttribute(
      'material',
      \`shader: flat;
       color: \${color};
       transparent: true;
       opacity: \${GLOW_OPACITY};
       depthWrite: false;
       side: double\`
    );

    // 속도: 빛이 반복해서 커졌다 작아지는 효과
    glow.setAttribute(
      'animation',
      \`property: scale;
       from: 1 1 1;
       to: 1.25 1.25 1.25;
       dur: \${PULSE_SPEED};
       dir: alternate;
       loop: true;
       easing: easeInOutSine\`
    );

    portalGroup.appendChild(glow);


    /* 실제로 누를 수 있는 이동 원판 */

    const disk = document.createElement('a-circle');

    // 클릭할 수 있도록 모양 태그에 직접 class 적용
    disk.setAttribute('class', 'clickable');

    // 이동할 공간 정보 저장
    disk.setAttribute('data-target', target);

    // 위치: 코드 위쪽 ROOM_LINKS의 좌표
    disk.setAttribute('position', link.position);

    // 회전: 바닥과 평행하도록 눕히기
    disk.setAttribute('rotation', '-90 0 0');

    // 크기: 원판 반지름
    disk.setAttribute('radius', PORTAL_RADIUS);

    // 색: 이동할 공간마다 다른 색
    disk.setAttribute(
      'material',
      \`shader: flat;
       color: \${color};
       transparent: true;
       opacity: \${PORTAL_OPACITY};
       side: double\`
    );

    // 마우스로 누르거나 터치하면 공간 이동
    disk.addEventListener('click', function(event) {

      event.stopPropagation();
      moveRoom(target);

    });

    // 마우스를 원판 위에 올리면 이동할 공간 안내
    disk.addEventListener('mouseenter', function() {

      if (isMoving) {
        return;
      }

      disk.setAttribute('material', 'color', '#ffffff');

      guideText.textContent =
        '📍 ' + ROOM_INFO[target].name +
        '(으)로 이동하려면 원판을 누르세요';

    });

    // 마우스가 원판에서 벗어나면 원래대로 돌아오기
    disk.addEventListener('mouseleave', function() {

      disk.setAttribute('material', 'color', color);

      if (!isMoving) {
        updateGuide();
      }

    });

    portalGroup.appendChild(disk);


    /* 이동 원판의 흰색 테두리 */

    const ring = document.createElement('a-ring');

    // 위치: 원판보다 살짝 위
    ring.setAttribute(
      'position',
      \`\${x} \${y + 0.01} \${z}\`
    );

    ring.setAttribute('rotation', '-90 0 0');

    // 크기: 테두리의 안쪽과 바깥쪽 반지름
    ring.setAttribute('radius-inner', PORTAL_RADIUS * 0.9);
    ring.setAttribute('radius-outer', PORTAL_RADIUS);

    // 색: 흰색 테두리
    ring.setAttribute(
      'material',
      'shader: flat; color: #ffffff; side: double'
    );

    portalGroup.appendChild(ring);

  });

  // 새로 만들어진 이동 원판을 클릭 대상으로 갱신
  if (scene.components.raycaster) {
    scene.components.raycaster.refreshObjects();
  }

}



/* =========================================
   ★ 6. 이번에 추가: 3D 설명 공 만들기
   ========================================= */

function createInfoPoints() {

  // 이전 공간에 있던 설명 공 모두 제거
  while (infoGroup.firstChild) {
    infoGroup.removeChild(infoGroup.firstChild);
  }

  // 현재 공간의 설명 지점 정보 가져오기
  const descriptions = ROOM_DESCRIPTIONS[currentRoom];

  descriptions.forEach(function(info) {


    /* -------------------------------------
       설명 공 바깥쪽의 빛 효과
       ------------------------------------- */

    const glow = document.createElement('a-sphere');

    // 위치: 설명 공과 같은 위치
    glow.setAttribute('position', info.position);

    // 크기: 설명 공보다 조금 크게 만들기
    glow.setAttribute(
      'radius',
      INFO_RADIUS * INFO_GLOW_SIZE
    );

    // 색: 반투명한 하늘색 빛
    glow.setAttribute(
      'material',
      \`shader: flat;
       color: \${INFO_COLOR};
       transparent: true;
       opacity: \${INFO_GLOW_OPACITY};
       depthWrite: false\`
    );

    // 속도: 빛이 커졌다 작아지는 효과
    glow.setAttribute(
      'animation',
      \`property: scale;
       from: 1 1 1;
       to: 1.3 1.3 1.3;
       dur: \${INFO_PULSE_SPEED};
       dir: alternate;
       loop: true;
       easing: easeInOutSine\`
    );

    // 바깥쪽 빛은 클릭 대상에 포함하지 않음
    infoGroup.appendChild(glow);


    /* -------------------------------------
       실제로 누를 수 있는 설명 공
       ------------------------------------- */

    const ball = document.createElement('a-sphere');

    // 모양 태그인 a-sphere에 직접 클릭 class 적용
    ball.setAttribute('class', 'clickable');

    // 위치: ROOM_DESCRIPTIONS에서 설정한 좌표
    ball.setAttribute('position', info.position);

    // 크기: 설명 공 반지름
    ball.setAttribute('radius', INFO_RADIUS);

    // 색: 조명 없이도 밝게 보이는 하늘색
    ball.setAttribute(
      'material',
      \`shader: flat;
       color: \${INFO_COLOR}\`
    );

    // 속도: 설명 공이 부드럽게 커졌다 작아지는 효과
    ball.setAttribute(
      'animation',
      \`property: scale;
       from: 1 1 1;
       to: 1.15 1.15 1.15;
       dur: \${INFO_PULSE_SPEED};
       dir: alternate;
       loop: true;
       easing: easeInOutSine\`
    );


    /* 설명 공을 클릭하거나 터치했을 때 */

    ball.addEventListener('click', function(event) {

      event.stopPropagation();

      // 공간 이동 중에는 설명 상자를 열지 않음
      if (isMoving || !sceneReady) {
        return;
      }

      // 해당 설명 공의 제목과 내용 표시
      showInfo(info.title, info.text);

    });


    /* 마우스를 설명 공 위에 올렸을 때 */

    ball.addEventListener('mouseenter', function() {

      if (isMoving) {
        return;
      }

      // 색: 마우스를 올리면 흰색으로 변경
      ball.setAttribute(
        'material',
        'color',
        INFO_HOVER_COLOR
      );

      // 화면 위쪽 HTML 상자에 설명 제목 안내
      guideText.textContent =
        '💡 ' + info.title + ' — 공을 누르면 설명이 나와요';

    });


    /* 마우스가 설명 공에서 벗어났을 때 */

    ball.addEventListener('mouseleave', function() {

      // 원래 하늘색으로 돌아오기
      ball.setAttribute(
        'material',
        'color',
        INFO_COLOR
      );

      if (!isMoving) {
        updateGuide();
      }

    });

    infoGroup.appendChild(ball);

  });

  // 새 설명 공을 클릭 대상으로 갱신
  if (scene.components.raycaster) {
    scene.components.raycaster.refreshObjects();
  }

}



/* =========================================
   ★ 7. 이번에 추가: 설명 상자 열기와 닫기
   ========================================= */

/* 설명 상자 열기 */
function showInfo(title, text) {

  if (isMoving) {
    return;
  }

  // 제목과 설명 내용을 HTML 상자에 넣기
  infoTitle.textContent = title;
  infoText.textContent = text;

  // 거실에서는 스타일 단추 위쪽에 표시
  infoPanel.classList.toggle(
    'above-style',
    currentRoom === 'living'
  );

  // 설명 상자 보이기
  infoPanel.hidden = false;

}


/* 설명 상자 닫기 */
function closeInfo() {

  // 설명 상자 숨기기
  infoPanel.hidden = true;

}



/* =========================================
   8. 화면 위 안내 글 변경
   ========================================= */

function updateGuide() {

  guideText.textContent =
    '🏠 바다가 보이는 드림하우스 · ' +
    ROOM_INFO[currentRoom].name +
    ' — 화면을 끌어 둘러보세요';

  // 현재 공간에서 이동할 수 있는 원판의 색상 안내
  portalGuide.innerHTML = '';

  ROOM_LINKS[currentRoom].forEach(function(link, index) {

    const target = ROOM_INFO[link.to];

    const label = document.createElement('span');

    // 색: 이동 원판과 같은 색상
    label.style.color = target.color;

    label.textContent = '● ' + target.name;

    if (index > 0) {
      portalGuide.appendChild(
        document.createTextNode('　')
      );
    }

    portalGuide.appendChild(label);

  });


  // ★ 이번에 추가: 설명 공에 대한 안내 글
  const infoLabel = document.createElement('div');

  // 색: 설명 공과 같은 색상
  infoLabel.style.color = INFO_COLOR;
  infoLabel.style.marginTop = '4px';

  infoLabel.textContent =
    '💡 빛나는 공을 누르면 공간 설명이 나와요';

  portalGuide.appendChild(infoLabel);

}



/* =========================================
   9. 미니 평면도와 스타일 메뉴 변경
   ========================================= */

function updateRoomMenu() {

  const roomButtons =
    document.querySelectorAll('.room-button');

  roomButtons.forEach(function(button) {

    // 단추의 공간과 현재 공간이 같은지 확인
    const isCurrent =
      button.dataset.room === currentRoom;

    button.classList.toggle('active', isCurrent);

    button.setAttribute(
      'aria-pressed',
      String(isCurrent)
    );

  });

  // 거실에서만 낮·밤·모던 스타일 단추 보이기
  if (currentRoom === 'living') {
    styleMenu.style.display = 'flex';
  } else {
    styleMenu.style.display = 'none';
  }

}



/* =========================================
   10. 화면 전환에 필요한 보조 기능
   ========================================= */

/* 정해진 시간만큼 기다리는 기능 */
function delay(ms) {

  return new Promise(function(resolve) {
    setTimeout(resolve, ms);
  });

}


/* 새로운 장면이 화면에 그려질 시간을 주는 기능 */
function nextFrame() {

  return new Promise(function(resolve) {
    requestAnimationFrame(resolve);
  });

}


/* 공간 이동 중 단추를 잠그거나 다시 활성화 */
function lockButtons(locked) {

  const buttons = document.querySelectorAll(
    '.room-button, .style-button'
  );

  buttons.forEach(function(button) {
    button.disabled = locked;
  });

}



/* =========================================
   11. 다른 공간으로 이동하기
   ========================================= */

async function moveRoom(targetRoom) {

  // VR 공간이 아직 준비되지 않았다면 이동하지 않음
  if (!sceneReady) {
    return;
  }

  // 화면 전환 중이라면 추가 클릭 무시
  if (isMoving) {
    return;
  }

  // 현재 공간을 다시 누르면 이동하지 않음
  if (currentRoom === targetRoom) {
    return;
  }

  // 존재하지 않는 공간으로 이동하지 않음
  if (!ROOM_INFO[targetRoom]) {
    return;
  }

  // 이동 잠금 시작
  isMoving = true;

  lockButtons(true);


  // ★ 이번에 추가: 공간 이동 전에 설명 상자 닫기
  closeInfo();


  try {

    // 이동 효과음 재생
    // 체험 시작 전이라면 소리 없음
    playMoveSound();

    // 1. 화면이 어두워짐
    fadeScreen.classList.add('dark');

    await delay(FADE_TIME);

    // 2. 현재 공간 변경
    currentRoom = targetRoom;

    // 3. 새로운 360도 배경으로 변경
    if (currentRoom === 'living') {

      // 거실은 마지막으로 선택한 스타일 유지
      sky.setAttribute('src', '#' + livingStyle);

    } else {

      // 침실, 주방, 테라스 이미지 적용
      sky.setAttribute('src', '#' + currentRoom);

    }

    // 4. 새로운 공간의 이동 원판 만들기
    createPortals();


    // ★ 이번에 추가: 새로운 공간의 설명 공 만들기
    createInfoPoints();


    // 5. 안내 글과 평면도 변경
    updateGuide();
    updateRoomMenu();

    // 새로운 장면이 화면에 그려질 시간 확보
    await nextFrame();
    await nextFrame();
    await delay(DARK_TIME);

  } finally {

    // 6. 검은 막을 없애 화면이 다시 밝아짐
    fadeScreen.classList.remove('dark');

    await delay(FADE_TIME);

    // 7. 이동이 끝났으므로 다시 클릭 가능
    isMoving = false;

    lockButtons(false);

  }

}



/* =========================================
   12. 기존 거실 스타일 변경 기능
   ========================================= */

function changeRoom(imageId, selectedButton) {

  // 거실에서만 스타일 변경 가능
  if (!sceneReady ||
      currentRoom !== 'living' ||
      isMoving) {
    return;
  }

  // 마지막으로 선택한 거실 스타일 기억
  livingStyle = imageId;

  // 기존 방식대로 360도 배경 변경
  // 배경 회전 각도와 카메라 방향은 바꾸지 않음
  sky.setAttribute('src', '#' + imageId);

  // 모든 스타일 단추 찾기
  const buttons =
    document.querySelectorAll('.style-button');

  // 모든 단추의 선택 표시 없애기
  buttons.forEach(function(button) {

    button.classList.remove('active');
    button.setAttribute('aria-pressed', 'false');

  });

  // 지금 누른 단추만 선택 색으로 바꾸기
  selectedButton.classList.add('active');

  selectedButton.setAttribute(
    'aria-pressed',
    'true'
  );

}



/* =========================================
   13. VR 공간이 준비되면 처음 실행
   ========================================= */

function initializeScene() {

  // 시선만 고정해도 자동 클릭되는 기능 끄기
  // 마우스와 터치로 직접 누르는 방식 사용
  scene.setAttribute('cursor', 'fuse', false);

  // 처음 거실의 이동 원판 만들기
  createPortals();


  // ★ 이번에 추가: 처음 거실의 설명 공 만들기
  createInfoPoints();


  // 처음 안내 글 표시
  updateGuide();

  // 처음 평면도 표시
  updateRoomMenu();

  // 이제 공간 이동 가능
  sceneReady = true;

  lockButtons(false);

}


// 이미지와 VR 공간이 준비되기 전에는 단추 잠그기
lockButtons(true);

// VR 공간의 준비 상태에 따라 실행
if (scene.hasLoaded) {

  initializeScene();

} else {

  scene.addEventListener(
    'loaded',
    initializeScene,
    { once: true }
  );

}

</script>

</body>
</html>`
  }
];

/* ── 프롬프트 틀 ─────────────────────────────────────────────
   [ ] 칸은 AI 채팅창에 붙여넣은 뒤 내 내용으로 바꿔 씁니다.
   {CODE} {ERRORS} 는 스튜디오가 자동으로 채웁니다. */
window.VR_FIXED_CONDITIONS =
`- A-Frame 1.8.0(https://aframe.io/releases/1.8.0/aframe.min.js)을 쓰는 HTML 파일 하나의 전체 코드
- 설치나 API 키 없이 실행되게
- 마우스와 터치로 누를 수 있게 a-scene에 cursor="rayOrigin: mouse"
- 한국어 글은 a-text 대신 화면 위 HTML 상자로
- 이미지는 내가 알려 준 파일 이름 그대로 쓰기
- 누를 수 있게 할 물체는 묶음(a-entity)이 아니라 모양 태그(a-sphere 등)에 class를 붙이기
- 소리를 넣을 때는 '체험 시작' 단추를 누른 뒤에 나게 (소리 파일이 없으면 코드로 만든 소리)
- 360 배경(a-sky)에는 rotation="0 -90 0"을 넣어 그림 가운데가 처음 정면에 보이게
- 관람객 카메라는 position="0 0 0"
- 위치·크기·색·속도를 바꾸는 곳에 한국어 주석`;

window.VR_PROMPTS = {
  bg: { label: '360 배경 그림', desc: 'AI 이미지 도구로 360 배경을 만들 때 (코드 없음)',
    text:
`[장소]를 360도로 둘러볼 수 있는 등장방형(equirectangular) 파노라마 이미지를 만들어 줘.
가로:세로 2:1 비율, 왼쪽 끝과 오른쪽 끝이 자연스럽게 이어지게.
위쪽은 [머리 위에 보일 것], 가운데는 [눈높이에 보일 것], 아래쪽은 [발밑에 보일 것].
[분위기 · 시간 · 날씨] 느낌으로.
사람과 글자는 넣지 마.` },

  create: { label: '처음 만들기', desc: '내 360 그림으로 첫 장면을 만들 때 (그림을 먼저 넣기)',
    text:
`[페르소나] 너는 A-Frame으로 웹 VR을 만드는 개발자이고, 고등학생에게 쉽게 설명하는 선생님이야.
나는 HTML을 조금 아는 고등학생이야.

[맥락] 수업용 VR 스튜디오(브라우저)에 코드를 붙여넣어 노트북과 태블릿에서 실행해.
내 공간 이름: [내 공간 이름. 예) 노을이 보이는 우리 집 거실]
관람객이 할 일: [관람객은 이 공간에서 ○○을 하며 ○○을 알게 된다]
쓸 수 있는 이미지: {IMAGES}

[구체적 지시] 이번에는 아래만 만들어 줘.
- 위 360 배경 그림으로 사방을 둘러볼 수 있는 공간 (마우스·손가락으로 끌어 둘러보기)
- 화면 위쪽 가운데에 '내 공간 이름 — 화면을 끌어 둘러보세요' 안내 글 상자
나머지 기능은 다음에 하나씩 부탁할게.

[출력 형식]
{FIXED}
- 코드 뒤에, 내가 직접 바꿔 볼 만한 값 3개를 알려 줘` },

  add: { label: '기능 더하기', desc: '잘 돌아가는 코드에 기능 하나를 더할 때',
    text:
`[페르소나] 너는 A-Frame으로 웹 VR을 만드는 개발자이고, 고등학생에게 쉽게 설명하는 선생님이야.
나는 A-Frame으로 웹 VR을 만들고 있는 고등학생이야.

[맥락] 아래는 지금 내 코드 전체야. 수업용 VR 스튜디오에서 잘 실행되고 있어.
\`\`\`html
{CODE}
\`\`\`
쓸 수 있는 이미지: {IMAGES}

[구체적 지시] 아래 기능 하나만 더해 줘.
- [더할 기능: 무엇이 / 언제 / 어떻게. 예) 부품 3개를 모두 누르면 신호등이 초록색으로 바뀌게]
지금 있는 [바꾸면 안 되는 것. 예) 행성 공전 움직임]은 바꾸지 마.

[출력 형식]
- 바뀐 부분이 어디인지 먼저 알려 주고, 전체 코드를 한 덩어리로 줘
{FIXED}` },

  differ: { label: '생각과 다를 때', desc: '실행은 되는데 요구사항과 다르게 나올 때',
    text:
`[페르소나] 너는 A-Frame으로 웹 VR을 만드는 개발자이고, 고등학생에게 쉽게 설명하는 선생님이야.
나는 A-Frame으로 웹 VR을 만들고 있는 고등학생이야.

[맥락] 아래 코드를 수업용 VR 스튜디오에서 실행했더니 생각과 다르게 나와.
- 내 요구사항: [요구사항 줄을 그대로. 예) 구조 신호기를 내 정면 3m에]
- 지금 보이는 모습: [보이는 그대로. 예) 신호기가 내 뒤에 있어]
\`\`\`html
{CODE}
\`\`\`

[구체적 지시] 왜 그렇게 나오는지 먼저 쉬운 말로 알려 주고, 요구사항대로 고쳐 줘. 다른 부분은 그대로 둬.

[출력 형식]
- 원인 → 바뀐 부분 → 전체 코드 순서로
{FIXED}` },

  error: { label: '오류가 날 때', desc: '스튜디오 오류 칸에 빨간 글이 있을 때',
    text:
`[페르소나] 너는 A-Frame으로 웹 VR을 만드는 개발자이고, 고등학생에게 쉽게 설명하는 선생님이야.
나는 A-Frame으로 웹 VR을 만들고 있는 고등학생이야.

[맥락] 수업용 VR 스튜디오에서 아래 코드를 실행했더니 오류가 났어.
오류 메시지:
{ERRORS}
내 코드:
\`\`\`html
{CODE}
\`\`\`

[구체적 지시] 왜 이 오류가 났는지 먼저 쉬운 말로 알려 주고, 고친 전체 코드를 줘.

[출력 형식]
- 원인 설명 → 고친 전체 코드 순서로
- 같은 실수를 안 하려면 무엇을 조심해야 하는지 한 줄로
{FIXED}` },

  explain: { label: '코드 설명', desc: '코드가 무슨 뜻인지 모를 때',
    text:
`[페르소나] 너는 A-Frame을 고등학생에게 쉽게 설명하는 선생님이야.
나는 HTML을 조금 아는 고등학생이야.

[맥락] 수업용 VR 스튜디오에서 아래 A-Frame 코드를 실행하고 있어.
\`\`\`html
{CODE}
\`\`\`

[구체적 지시] 이 코드를 ① 엔진 불러오기 ② 3D 세계(a-scene) ③ 재료 창고(a-assets) ④ 배경·바닥·물체 ⑤ 반응 규칙(script) 순서로 나눠서, 줄마다 무슨 일을 하는지 쉬운 말로 설명해 줘.
특히 궁금한 줄: [궁금한 줄을 붙여넣기 / 없으면 '없음']

[출력 형식]
- 표로 정리해 줘: 줄 | 하는 일 | 값을 바꾸면 어떻게 되나
- 마지막에 내가 직접 바꿔 볼 만한 값 3개를 알려 줘` }
};
