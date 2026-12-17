// الأسئلة: كل سؤال إلو نص وخيارات ورقم الجواب الصحيح (correct) وبيبدأ العد من 0
const questions = [
  {
    question: "What is the capital of France?",
    options: ["Berlin", "Paris", "Rome", "Madrid"],
    correct: 1
  },
  {
    question: "What is 2 + 2?",
    options: ["3", "4", "5", "6"],
    correct: 1
  },
  {
    question: "Which planet is known as the Red Planet?",
    options: ["Venus", "Jupiter", "Mars", "Saturn"],
    correct: 2
  },
  {
    question: "Which language is used to style web pages?",
    options: ["HTML", "CSS", "Python", "SQL"],
    correct: 1
  },
  {
    question: "What is the largest ocean on Earth?",
    options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
    correct: 3
  }
];

// رقم السؤال الحالي، والنقاط، وأجوبة المستخدم
let currentIndex = 0;
let score = 0;
let userAnswers = [];

// ربط عناصر الصفحة
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const questionCounter = document.getElementById('question-counter');
const questionText = document.getElementById('question-text');
const optionsList = document.getElementById('options-list');
const quizError = document.getElementById('quiz-error');
const nextBtn = document.getElementById('next-btn');
const scoreText = document.getElementById('score-text');
const answersSummary = document.getElementById('answers-summary');
const restartBtn = document.getElementById('restart-btn');

nextBtn.addEventListener("click", nextQuestion);
restartBtn.addEventListener("click", restartQuiz);

// عرض السؤال على الشاشة
function showQuestion() {

  // منجيب السؤال الحالي حسب رقم ترتيبه بالمصفوفة
  const question = questions[currentIndex];

  // منعرض رقم السؤال الحالي من أصل عدد الأسئلة كلها
  questionCounter.innerHTML = "Question " + (currentIndex + 1) + " of " + questions.length;

  // منعرض نص السؤال الحالي
  questionText.innerHTML = question.question;

  // منفضي قائمة الخيارات القديمة قبل ما نعرض خيارات السؤال الجديد
  optionsList.innerHTML = "";

  // منمر على كل الخيارات الموجودة بالسؤال، ومنجيب الخيار ورقم ترتيبه
  question.options.forEach(function (option, index) {

    // منضيف كل خيار على الشاشة ضمن مربع اختيار دائري (Radio Button)
    // حطّينا input جوا label مباشرة، مشان لما نكبس على النص كمان يتحدد الخيار
    optionsList.innerHTML += `
      <div class="form-check mb-2">
        <label class="form-check-label">
          <input class="form-check-input me-2" type="radio" name="option" value="${index}">
          ${option}
        </label>
      </div>`;
  });

  // إذا وصلنا لآخر سؤال بالاختبار
  if (currentIndex === questions.length - 1) {

    // منغير نص الزر ليصير Finish بدل Next
    nextBtn.innerHTML = "Finish";

  } else {

    // إذا مو آخر سؤال، منخلي نص الزر Next
    nextBtn.innerHTML = "Next";
  }
}

// Next (التالي) 
function nextQuestion() {

  // منجيب الخيار اللي المستخدم اختاره من أزرار الراديو مباشرة
  // :checked يعني الخيار اللي عليه تحديد
  const selectedOption = document.querySelector('input[name="option"]:checked');

  // إذا المستخدم ما اختار أي جواب، منعرضله رسالة تنبيه
  if (!selectedOption) {
   
    quizError.innerHTML = "Please select an answer.";

    quizError.classList.remove("d-none");

    // منوقف تنفيذ الدالة هون، وما مننتقل للسؤال التالي
    return;
  }

  // إذا المستخدم اختار جواب، منخفي رسالة الخطأ
  quizError.classList.add("d-none");

  // منحول قيمة الخيار المختار من نص لرقم
  const selectedIndex = Number(selectedOption.value);

  // منحفظ رقم الجواب اللي اختاره المستخدم بمصفوفة الإجابات
  userAnswers.push(selectedIndex);

  // إذا رقم الجواب المختار بيساوي رقم الجواب الصحيح، منزيد العلامة نقطة
  if (selectedIndex === questions[currentIndex].correct) {
    score = score + 1;
  }

  // منزيد رقم السؤال الحالي واحد لحتى ننتقل للسؤال التالي
  currentIndex = currentIndex + 1;

  // إذا لسا في أسئلة بالمصفوفة، منعرض السؤال التالي
  if (currentIndex < questions.length) {
    showQuestion();

  // إذا خلصت كل الأسئلة، منعرض النتيجة النهائية
  } else {
    showResult();
  }
}

// شاشة النتيجة
function showResult() {

  // منخفي شاشة الأسئلة
  quizScreen.classList.add("d-none");

  // منظهر شاشة النتيجة
  resultScreen.classList.remove("d-none");

  // منعرض علامة المستخدم من أصل عدد الأسئلة الكلي
  scoreText.innerHTML = "Your score: " + score + " / " + questions.length;

  // منفضي ملخص الإجابات القديمة قبل ما نعرض النتيجة الجديدة
  answersSummary.innerHTML = "";

  // منمر على كل الأسئلة لحتى نعرض جواب المستخدم والجواب الصحيح
  questions.forEach(function (question, i) {

    // منجيب جواب المستخدم حسب رقم السؤال من مصفوفة الإجابات
    const userAnswer = userAnswers[i];

    // منتحقق إذا جواب المستخدم هو نفسه رقم الجواب الصحيح
    const isCorrect = userAnswer === question.correct;

    // منضيف تفاصيل السؤال والجواب على شاشة النتيجة
    answersSummary.innerHTML += `
      <div class="border rounded p-3 mb-2">

        <!-- منعرض رقم السؤال ونصه بخط عريض -->
        <div class="fw-bold">${i + 1}. ${question.question}</div>

        <!-- إذا الجواب صح منعرضه بالأخضر، وإذا غلط منعرضه بالأحمر -->
        <div class="${isCorrect ? "text-success" : "text-danger"}">
          Your answer: ${question.options[userAnswer]} ${isCorrect ? "✔" : "✘"}
        </div>

        <!-- إذا الجواب غلط منعرض الجواب الصحيح باللون الأخضر -->
        ${isCorrect ? "" : `<div class="text-success">Correct answer: ${question.options[question.correct]}</div>`}

      </div>`;
  });
}

/* إعادة البدء */
function restartQuiz() {
  currentIndex = 0;
  score = 0;
  userAnswers = [];

  // منصفر كل شي ومنرجع شاشة الأسئلة
  resultScreen.classList.add("d-none");
  quizScreen.classList.remove("d-none");
  quizError.classList.add("d-none");

  showQuestion();
}

// منعرض أول سؤال لما تنفتح الصفحة
showQuestion();