/* ═══════════════════════════════════════════════════════════
   웹 VR 수업 · 예제 코드와 프롬프트 틀
   수업 페이지와 VR 제작 스튜디오가 함께 씁니다.
   ═══════════════════════════════════════════════════════════ */

/* 스튜디오에 처음부터 들어 있는 이미지 (코드에서는 이름만 쓰면 됨) */
window.VR_BUILTIN_IMAGES = {
  'grid360.jpg':  { url: 'assets/grid360.jpg',  label: '방향 격자 360 (정면·오른쪽·뒤·왼쪽 표시)' },
  'space360.jpg': { url: 'assets/space360.jpg', label: '우주 360 (별과 성운)' }
};

window.VR_EXAMPLES = [
  {
    id: 'start', lesson: 1,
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
    id: 'skeleton', lesson: 1,
    title: 'HTML 뼈대 다섯 부분 (①~⑤)',
    code:
`<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8">
    <!-- ① 엔진 불러오기: A-Frame 1.8.0 -->
    <script src="https://aframe.io/releases/1.8.0/aframe.min.js"></script>
  </head>
  <body>
    <!-- ② 3D 세계 + 마우스·터치로 누를 수 있게 하는 커서 -->
    <a-scene cursor="rayOrigin: mouse">

      <!-- ③ 재료 창고: 여러 번 쓸 이미지·소리를 미리 불러 둠 -->
      <a-assets>
        <img id="grid" src="grid360.jpg">
      </a-assets>

      <!-- ④ 배경 · 바닥 · 물체 -->
      <a-sky src="#grid" rotation="0 -90 0"></a-sky>       <!-- 360 배경: 사진 가운데가 정면에 오게 돌림 -->
      <a-plane rotation="-90 0 0" width="10" height="10" color="#cfd8c4"></a-plane>  <!-- 바닥 -->
      <a-box id="box" position="0 1 -3" color="#2f6fe4"></a-box>                   <!-- 정면 3m, 높이 1m -->

    </a-scene>

    <!-- ⑤ 반응 규칙: 상자를 누르면 색이 바뀜 -->
    <script>
      const box = document.querySelector('#box');
      box.addEventListener('click', function () {
        box.setAttribute('color', '#d02b2b');   // 누르면 빨간색
      });
    </script>
  </body>
</html>
`
  },
  {
    id: 'directions', lesson: 1,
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
    id: 'beacon', lesson: 1,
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
- 위치·크기·색·속도를 바꾸는 곳에 한국어 주석`;

window.VR_PROMPTS = {
  create: { label: '처음 만들기', desc: '테마와 요구사항으로 첫 장면(뼈대)을 부탁할 때',
    text:
`[페르소나] 너는 A-Frame으로 웹 VR을 만드는 개발자이고, 고등학생에게 쉽게 설명하는 선생님이야.
나는 HTML을 조금 아는 고등학생이야.

[맥락] 수업용 VR 스튜디오(브라우저)에 코드를 붙여넣어 노트북과 태블릿에서 실행해.
테마: [내 테마]
관람객이 할 일: [관람객은 ○○에서 ○○을 하며 ○○을 알게 된다/느낀다]
쓸 수 있는 이미지: [파일 이름과 용도. 예) space360.jpg = 360 배경 / 없으면 '없음']

[구체적 지시] 이번에는 아래만 만들어 줘.
- [요구사항 1. 예) 배경: 어두운 우주]
- [요구사항 2. 예) 바닥: 붉은 모래 행성 표면]
- [요구사항 3. 예) 구조 신호기를 내 정면 3m, 바닥 위에]
나머지 요구사항은 다음에 하나씩 부탁할게.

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
