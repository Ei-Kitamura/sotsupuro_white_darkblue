const quiz = [
  {
    word: "cell",
    choices: ["植物", "セリ", "販売", "細胞"],
    answer: 3
  },
  {
    word: "trust",
    choices: ["投資する", "証券", "を信頼する", "勝利"],
    answer: 2
  },
  {
    word: "apply",
    choices: ["戦う", "空の", "アプリケーション", "申し込む"],
    answer: 3
  },
  {
    word: "consider",
    choices: ["嫌がる", "を保つ", "を比べる", "をみなす"],
    answer: 3
  },
  {
    word: "participant",
    choices: ["会合", "人数", "賛成", "参加者"],
    answer: 3
  },
  {
    word: "bill",
    choices: ["請求書", "高層建築物", "朝食", "細胞"],
    answer: 0
  },
  {
    word: "raise",
    choices: ["赤紫の", "酸っぱい", "を育てる", "を保つ"],
    answer: 2
  },
  {
    word: "nearby",
    choices: ["中の", "すぐ近くの", "安い", "道中の"],
    answer: 1
  },
  {
    word: "board",
    choices: ["株主還元", "絆", "委員会", "橋"],
    answer: 2
  },
  {
    word: "instruction",
    choices: ["曲", "仲介", "指示", "障害"],
    answer: 2
  }
];

let current = 0;
let score = 0;
let answered = false;

// ★ 追加：開始時間と終了時間
let startTime;
let endTime;

const question = document.getElementById("question");
const buttons = document.querySelectorAll(".choice");
const result = document.getElementById("result");
const questionNumber = document.getElementById("questionNumber");

function loadQuiz() {
  // 最初の問題が読み込まれたときに時間計測開始
  if (current === 0) {
    startTime = new Date();
  }

  result.innerText = "";
  answered = false;

  question.innerText = quiz[current].word;
  questionNumber.innerText = `第 ${current + 1} 問 / ${quiz.length} 問`;

  buttons.forEach((btn, index) => {
    btn.innerText = quiz[current].choices[index];
    btn.disabled = false;
  });
}

function checkAnswer(index) {
  answered = true;
  buttons.forEach(btn => btn.disabled = true);

  if (index === quiz[current].answer) {
    result.innerText = "⭕ 正解！";
    score++;
  } else {
    result.innerText = "✖️ 不正解！";
  }
}

function nextQuestion() {

  // ★ 未回答のとき確認する
  if (!answered) {
    const goNext = confirm("まだ回答していません。本当に次の問題に進みますか？");

    if (!goNext) {
      return;
    }

    result.innerText = "✖️ 未回答";
  }

  current++;

  if (current >= quiz.length) {
    endTime = new Date();
    showResult();
    return;
  }

  loadQuiz();
}

function showResult() {
  const timeDiff = Math.floor((endTime - startTime) / 1000); // 秒
  const minutes = Math.floor(timeDiff / 60);
  const seconds = timeDiff % 60;

  question.innerText = "クイズ終了！";
  questionNumber.innerText = "";
  document.getElementById("choices").style.display = "none";

  result.innerText =
    `あなたの結果：${quiz.length} 問中 ${score} 問正解 🎉\n` +
    `所要時間：${minutes} 分 ${seconds} 秒`;

  document.getElementById("nextBtn").style.display = "none";
}

loadQuiz();
