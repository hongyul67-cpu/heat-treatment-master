/* ══════════════════════════════════════════════════════════════
   slide-materials.js — 열처리 수업 슬라이드 19장(5단원)에서 자료 열기

   ▸ 공용 뷰어(links/board-pro.js)의 「이 장의 활동지」가 그 장의 그림 · 요점 · 「같이 복습하자」 발문을
     그대로 쓰는 학생 PC 활동지를 열고, 같은 화면에서 A4 로 인쇄한다.
   ▸ 여기서는 장마다 고정 주소(materialId = heat-book-번호)와 관련 자료(materials)만 붙인다.
     주차 유인물은 롤러 받침대 R-18 · 롤러 축 시편 같은 다른 사례이므로 「응용」을 붙인다.
     모듈 설명 장(heat-goal · experiment-sheet · specimen-check)은 같은 개념을 짧게 다시 짚는 장이다.
   ▸ 형성평가는 각 장의 퀴즈(ansq)를 공용 뷰어가 단원 끝 「단원명 · 형성평가」 묶음으로 따로 모은다.
   ▸ 주소  index.html?bp-slide=heat-book-8 (교사) · index.html?bp-sheet=heat-book-8 (학생)
   ▸ 17주 편성 예시(주 → 장): 1→11 · 2→3 · 3→1 · 4→9 · 5→2 · 6→14 · 7→6 · 8→4 · 9→5 · 10→10 ·
     11→7 · 12→13 · 13→16 · 14→8 · 15→17 · 16→15 · 17→18 (12 불꽃시험 · 19 안전은 실기 대비 장)
   ══════════════════════════════════════════════════════════════ */
(function (W) {
  'use strict';
  var L = W.LESSON;
  if (!L || !L.length) return;

  function wk(n, name) {
    var p = n < 10 ? '0' + n : '' + n;
    return ['응용 · ' + name + ' (' + n + '주 유인물)', 'handout/w' + p + '.html'];
  }
  function hg(n, t) { return ['같은 개념 · 모듈 설명 ' + n + '주 「' + t + '」', 'heat-goal.html?module-stage=' + n + '#slides']; }
  function ex(n, t) { return ['같은 개념 · 모듈 설명 ' + n + '주 「' + t + '」', 'experiment-sheet.html?w=' + n + '#slides']; }
  function sc(n, t) { return ['같은 개념 · 모듈 설명 ' + n + '주 「' + t + '」', 'specimen-check.html?module-stage=' + (n - 11) + '#slides']; }

  var R = {
    w01: wk(1, '롤러 받침대 R-18 사용 조건별 목표표'),
    w02: wk(2, '선도 P와 Q 구간 표시도'),
    w03: wk(3, '네 냉각 선의 빠르기 대조표'),
    w04: wk(4, '뜨임 전후 성질 변화 메모'),
    w05: wk(5, '롤러 축 RB-20-03 목표 성질과 열처리 선도'),
    w06: wk(6, '기준 실행 조건표 · 한 조건만 바꾸기'),
    w07: wk(7, '같은 재료 두 실행 냉각 조건 비교'),
    w08: wk(8, '유지 조건 관찰표'),
    w09: wk(9, '조직 그림 근거 메모'),
    w10: wk(10, '조건과 예상 경도 비교표 · 같은 눈금'),
    w11: wk(11, '세 짝 조건표 · 모형 조건·조직·예상 경도'),
    w12: wk(12, '롤러 축 시편 이력 대조표'),
    w13: wk(13, '시편별 측정 기록 · 위치·척도·출처'),
    w14: wk(14, '측정 위치별 차이 메모'),
    w15: wk(15, '불일치 원인 확인표 · 원기록부터'),
    w16: wk(16, '짝 검토와 보완 기록'),
    w17: wk(17, '예상값과 측정값 대조 기록'),
    m1: ['보충지 1 · 선도 세 구간과 4대 열처리(쉬운 단계)', 'handout/m1-plus.html'],
    m2: ['보충지 2 · 공정한 비교 다시 보기(쉬운 단계)', 'handout/m2-plus.html'],
    m3: ['보충지 3 · 기록 한 줄 바로 쓰기(쉬운 단계)', 'handout/m3-plus.html'],
    hg1: hg(1, '부품이 쓰이는 장면에서 요구 성질 찾기'),
    hg2: hg(2, '열처리 선도의 축과 세 구간'),
    hg3: hg(3, '같은 가열, 다른 냉각 — 풀림과 담금질'),
    hg4: hg(4, '뜨임으로 얻는 것과 감수하는 것'),
    hg5: hg(5, '새 부품에 맞는 과정을 골라 선도로 설명하기'),
    ex6: ex(6, '두 실행에서 한 칸만 바꾸려면?'),
    ex7: ex(7, '냉각 구간의 기울기와 경도'),
    ex8: ex(8, '유지시간과 경도를 따로 기록하기'),
    ex9: ex(9, '조직 이름을 말하기 전에 위치 짚기'),
    ex10: ex(10, '같은 눈금으로 요구 경도와 비교하기'),
    ex11: ex(11, '두 조건을 바꾼 기록 바로잡기'),
    sc12: sc(12, '예상값과 측정값은 출처가 다르다'),
    sc13: sc(13, '측정 기록은 위치와 단위를 함께 읽는다'),
    sc14: sc(14, '같은 시편, 다른 위치'),
    sc15: sc(15, '예상과 측정이 다를 때 확인할 순서'),
    sc16: sc(16, '짝의 메모를 원기록과 대조해 보완하기'),
    sc17: sc(17, '측정으로 판단하고 모형의 한계를 밝힌다'),
    pg: ['응용 실습 파일 · 목표 성질에 맞는 열처리 과정 읽기', 'heat-goal.html#assignment'],
    pc: ['응용 실습 파일 · 한 조건만 바꿔 두 결과 비교하기', 'index.html?assignment=compare'],
    ps: ['응용 실습 파일 · 모형의 예상과 시편 측정 구분하기', 'specimen-check.html#assignment'],
    rec: ['조건 비교 기록지(6~11주 · 인쇄용)', 'experiment-sheet.html#record'],
    sim: ['도구 · 열처리로 시뮬레이터(조건을 바꿔 예상 경도 보기)', 'index.html#sim'],
    game: ['도구 · 훈련 게임(냉각·조직·강종·불꽃시험·실기 공개문제 퀴즈)', 'index.html#game']
  };

  /* 장 번호 : [장 제목(lesson.js 와 대조), 관련 자료 키] */
  var ROWS = {
    1: ['열처리 4형제 — 가열은 같고 냉각이 다르다', 'w03 hg3 m1 pg'],
    2: ['왜 800℃ 넘게 데우나 — 변태점', 'w05 hg5 m1 sim'],
    3: ['열처리 선도 — 실기에서 직접 그려야 한다', 'w02 hg2 m1 pg'],
    4: ['유지시간 — 속까지 데워져야 한다', 'w08 ex8 m2 sim'],
    5: ['냉각이 빠를수록 단단하다 — 조직의 순서', 'w09 ex9 m2 game'],
    6: ['Ms · Mf — 마르텐사이트가 생기는 구간', 'w07 ex7 m2 sim'],
    7: ['강종에 맞는 냉각재 — 탄소강은 물, 합금강은 기름', 'w11 ex11 m2 pc'],
    8: ['질량효과 — 굵으면 속이 안 굳는다', 'w14 sc14 m3 ps'],
    9: ['템퍼링 — 일부러 경도를 낮춘다', 'w04 hg4 m1 pg'],
    10: ['템퍼링 취성 — 피해야 할 온도대', 'w10 ex10 m2 rec'],
    11: ['표면경화 — 겉은 단단하게, 속은 질기게', 'w01 hg1 m1 pg'],
    12: ['불꽃시험 — 6개를 1분 안에 가린다', 'game'],
    13: ['강종 기호 읽기 — 공개문제 6가지', 'w12 sc12 m3 ps'],
    14: ['SM45C 와 SCM440 — 조건이 다르다', 'w06 ex6 m2 pc'],
    15: ['시험 흐름 — 3시간 30분을 어떻게 쓰나', 'w16 sc16 m3 game'],
    16: ['경도 측정 — HRC 를 3회 잰다', 'w13 sc13 m3 ps'],
    17: ['실격 · 오작 — 이것만은 피하자', 'w15 sc15 m3 game'],
    18: ['제대로 됐는지 확인하는 법', 'w17 sc17 m3 ps'],
    19: ['열처리 안전 — 800℃와 기름을 다룬다', 'game sim']
  };

  L.forEach(function (s, i) {
    var row = ROWS[i + 1];
    if (!row || row[0] !== s.t) { if (W.console) console.warn('slide-materials: ' + (i + 1) + '장 제목 확인 필요 — ' + s.t); return; }
    s.materialId = 'heat-book-' + (i + 1);
    s.materials = row[1].split(' ').map(function (k) { return { label: R[k][0], url: R[k][1] }; });
  });

  /* 교사 장 주소(bp-slide) · 학생 활동지 주소(bp-sheet)로 들어오면 수업 슬라이드를 바로 연다 */
  var q = new URLSearchParams(location.search);
  function boot() {
    if (!(q.has('bp-slide') || q.has('bp-sheet')) || !W.BoardPro || typeof W.openBoard !== 'function') return;
    W.openBoard();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})(window);
