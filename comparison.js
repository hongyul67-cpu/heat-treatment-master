(() => {
  const lessons = [
    {
      "title": "두 실행에서 한 칸만 바꾸려면?",
      "concept": "바꾸는 조건 위에 동그라미를 치고, 그대로 둘 세 칸에 밑줄을 긋습니다. 첫 실행 전에 결과가 어떻게 달라질지 근거와 함께 적으세요.",
      "setup": "냉각 방법을 비교하려고 합니다. 기준 실행과 둘째 실행을 가로로 읽어 보세요.",
      "rows": [
        [
          "실행",
          "강종",
          "가열",
          "유지",
          "냉각"
        ],
        [
          "기준",
          "SM45C",
          "840 °C",
          "30분",
          "수냉"
        ],
        [
          "비교",
          "SM45C",
          "840 °C",
          "30분",
          "노냉"
        ]
      ],
      "explain": "기준 실행의 모형 예상은 HRC 56입니다. 둘째 줄에서는 냉각 한 칸만 바뀝니다. 두 값이 달라지면 냉각 방법과 연결해 설명할 수 있습니다.",
      "task": "유인물 4번을 짚고 7번에 내가 바꿀 조건과 고정할 세 칸을 적으세요.",
      "question": "같은 강종에서 유지시간의 영향만 확인하려면 어떤 두 실행을 비교할까요?",
      "choices": [
        "30분 수냉과 45분 수냉",
        "30분 수냉과 45분 유냉"
      ],
      "answer": 0,
      "why": "가열 온도도 같게 두고 유지시간만 바꿉니다. 냉각까지 바꾸면 어느 조건이 영향을 주었는지 구별하기 어렵습니다."
    },
    {
      "title": "냉각 구간의 기울기와 경도",
      "concept": "선도가 수평을 끝내고 내려가기 시작하는 점을 찾으세요. 같은 눈금에서 더 가파르게 내려간 선이 더 빨리 식은 기록입니다.",
      "setup": "SM45C · 840 °C · 30분 고정. 유인물 4번의 두 실행을 비교합니다.",
      "rows": [
        [
          "냉각",
          "내려가는 선",
          "모형의 조직",
          "예상 경도"
        ],
        [
          "수냉",
          "가파름",
          "마르텐사이트",
          "HRC 56"
        ],
        [
          "노냉",
          "완만함",
          "펄라이트",
          "HRC 24"
        ]
      ],
      "explain": "수냉에서 노냉으로 바꾸자 선이 완만해졌습니다. 예상 경도는 56에서 24로 32 낮아졌습니다.",
      "task": "유인물 5·6번의 유냉과 공냉을 실행해 표를 채우고, 7번은 실행 전에 예상부터 쓰세요.",
      "question": "두 선도의 냉각 속도를 비교하기 전에 먼저 맞출 것은 무엇일까요?",
      "choices": [
        "그래프의 색",
        "시간축과 온도축의 눈금"
      ],
      "answer": 1,
      "why": "같은 구간이라도 가로축이나 세로축의 눈금이 다르면 기울기가 다르게 보입니다."
    },
    {
      "title": "유지시간과 경도를 따로 기록하기",
      "concept": "선도의 수평 구간은 같은 온도에 머무르는 시간입니다. 길이가 달라져도 예상 경도가 그대로일 수 있습니다.",
      "setup": "SM45C · 840 °C · 수냉 고정. 같은 시간 눈금에서 유지 구간을 읽습니다.",
      "rows": [
        [
          "유지시간",
          "수평 구간 길이",
          "예상 경도"
        ],
        [
          "30분",
          "기준 1칸",
          "HRC 56"
        ],
        [
          "60분",
          "기준의 2배",
          "HRC 56"
        ]
      ],
      "explain": "60 ÷ 30 = 2이므로 수평 구간이 두 배입니다. 이 모형의 경도 계산에는 유지시간이 들어가지 않습니다. 실제 시편의 경도는 따로 측정해야 합니다.",
      "task": "유인물 5번에서 10분과 90분을 비교한 뒤, 7번에는 달라진 항목과 그대로인 항목을 나눠 쓰세요.",
      "question": "같은 눈금에서 수평 구간이 20분에서 40분으로 바뀌면 길이는 어떻게 될까요?",
      "choices": [
        "두 배가 된다",
        "그대로다"
      ],
      "answer": 0,
      "why": "40 ÷ 20 = 2입니다. 선도의 길이 변화와 모형 경도 변화는 각각 기록합니다."
    },
    {
      "title": "조직 이름을 말하기 전에 위치 짚기",
      "concept": "9주 유인물의 모식도에서 한 지점을 고르세요. 어떤 무늬가 보여서 그 조직으로 판단했는지 짝에게 설명합니다.",
      "setup": "그림 ②의 a를 짚은 학생이 7주 실행 기록을 옆에 놓았습니다.",
      "rows": [
        [
          "그림 위치",
          "관찰한 모양",
          "대응하는 조직",
          "실행 기록"
        ],
        [
          "② a",
          "얇은 층이 번갈아 보임",
          "펄라이트",
          "노냉 HRC 24"
        ]
      ],
      "explain": "위치와 무늬를 먼저 쓰고 모형의 조직 이름과 대조합니다. 그림에서 보이는 모양만으로 경도 수치를 정할 수는 없습니다.",
      "task": "유인물 5·6번에서 그림 ①과 ③의 근거를 표시하고 7번에 자기 실행 기록을 연결하세요.",
      "question": "짝이 그림에서 같은 근거를 다시 찾을 수 있는 기록은 어느 쪽일까요?",
      "choices": [
        "②는 부드러운 조직이다",
        "②의 a에서 밝고 어두운 층이 반복된다"
      ],
      "answer": 1,
      "why": "그림 번호와 위치, 눈에 보이는 무늬를 쓰면 다른 사람도 같은 자리를 확인할 수 있습니다."
    },
    {
      "title": "같은 눈금으로 요구 경도와 비교하기",
      "concept": "요구값은 부품이 충족해야 하는 기준입니다. 세로축의 HRC 48 위치에 선을 긋고 모형의 예상 경도와 비교합니다.",
      "setup": "유인물 4번의 SM45C · 840 °C · 30분 조건입니다. 수업 과제의 요구값은 HRC 48 이상입니다.",
      "rows": [
        [
          "냉각",
          "예상 경도",
          "예상값 − 48",
          "기준 충족"
        ],
        [
          "수냉",
          "HRC 56",
          "+8",
          "충족"
        ],
        [
          "노냉",
          "HRC 24",
          "−24",
          "미달"
        ]
      ],
      "explain": "두 실행의 차이는 32입니다. 수냉과 요구값의 차이는 8입니다. 어떤 두 값을 비교했는지 문장에 붙여 씁니다.",
      "task": "유인물 5·6번에서는 수냉을 고정하고 온도만 바꿔 빈 막대를 그리세요. 7번은 처음 예상과 비교합니다.",
      "question": "다른 연습 시편의 예상 경도는 HRC 48입니다. HRC 48 이상이라는 기준을 충족할까요?",
      "choices": [
        "충족한다",
        "미달이다"
      ],
      "answer": 0,
      "why": "‘이상’에는 기준값도 포함되므로 차이가 0이면 충족합니다."
    },
    {
      "title": "두 조건을 바꾼 기록 바로잡기",
      "concept": "처음 기록은 남겨 두고 바뀐 칸마다 표시하세요. 가열 온도를 비교하려면 두 실행의 강종과 유지시간, 냉각을 일치시킵니다.",
      "setup": "SM45C · 30분 고정. 11주 유인물 (나)에서 가열 온도만 비교하도록 고친 예입니다.",
      "rows": [
        [
          "실행",
          "가열",
          "냉각",
          "예상 경도"
        ],
        [
          "기준",
          "840 °C",
          "수냉",
          "HRC 56"
        ],
        [
          "고친 기록",
          "790 °C",
          "수냉",
          "HRC 45"
        ]
      ],
      "explain": "가열 온도를 50 °C 낮추자 모형 경도가 11 낮아졌습니다. 처음 예상과 맞았는지 두 값과 선도의 변화를 들어 설명합니다.",
      "task": "6~10주 7번 기록을 모으세요. 파일 과제에서 예상과 이유를 먼저 쓰고 두 실행을 마친 뒤 선도 관찰과 판단 근거를 적으세요.",
      "question": "온도와 냉각이 함께 달라졌습니다. 온도의 영향만 확인하려면 무엇을 고칠까요?",
      "choices": [
        "두 실행의 경도 차이만 쓴다",
        "냉각을 같게 맞추고 다시 실행한다"
      ],
      "answer": 1,
      "why": "강종과 유지시간도 같아야 합니다. 조건이 바뀐 기록은 함께 남겨 수정 근거를 보여 주세요."
    }
  ];
  const get = id => document.getElementById(id);
  const selected = new Map();
  const requested = Number(new URLSearchParams(location.search).get('w'));
  let week = Number.isInteger(requested) && requested >= 6 && requested <= 11 ? requested : 6;

  function showPractice(lesson) {
    get('question').textContent = lesson.question;
    const choice = selected.get(week);
    get('choices').replaceChildren();
    lesson.choices.forEach((label, i) => {
      const button = document.createElement('button');
      button.textContent = label;
      button.disabled = choice !== undefined;
      button.setAttribute('aria-pressed', String(i === choice));
      button.onclick = () => {
        selected.set(week, i);
        showPractice(lesson);
      };
      get('choices').append(button);
    });
    get('feedback').textContent = choice === undefined ? '' :
      (choice === lesson.answer ? '맞았습니다. ' : '다시 짚어 봅시다. ') + lesson.why;
  }

  function show() {
    const lesson = lessons[week - 6];
    get('week').value = String(week);
    get('prev').disabled = week === 6;
    get('next').disabled = week === 11;
    get('topic').textContent = '열처리 · ' + week + '주 · 한 조건만 바꿔 두 결과 비교하기';
    for (const name of ['title', 'concept', 'setup', 'explain']) get(name).textContent = lesson[name];
    const table = get('example');
    table.replaceChildren();
    for (const [i, cells] of lesson.rows.entries()) {
      const row = table.insertRow();
      for (const value of cells) {
        const cell = document.createElement(i === 0 ? 'th' : 'td');
        if (i === 0) cell.scope = 'col';
        cell.textContent = value;
        row.append(cell);
      }
    }
    get('transfer').textContent = lesson.task;
    get('sheet').textContent = week + '주 유인물';
    get('sheet').href = 'handout/w' + String(week).padStart(2, '0') + '.html';
    get('semester').href = 'https://hongyul67-cpu.github.io/links-master/semester/heat-treatment.html#w' + week;
    showPractice(lesson);
  }

  function change(n) {
    week = n;
    const url = new URL(location.href);
    url.searchParams.set('w', week);
    url.hash = 'slides';
    history.replaceState(null, '', url);
    show();
    get('slides').scrollIntoView();
  }

  for (let w = 6; w <= 11; w++) get('week').add(new Option(w + '주', w));
  get('week').onchange = e => change(Number(e.target.value));
  get('prev').onclick = () => change(week - 1);
  get('next').onclick = () => change(week + 1);
  show();
  if (location.hash === '#practice') get('practice').scrollIntoView();
})();
