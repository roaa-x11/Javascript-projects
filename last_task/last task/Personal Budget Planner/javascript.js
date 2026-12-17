//  budget (الحالة) 
let budget = 0;
let expenses = [];//وتعريف عناصر الصفحة array

const budgetInput = document.getElementById('budget-input');
const setBudgetBtn = document.getElementById('set-budget-btn');
const budgetError = document.getElementById('budget-error');
const summaryBudget = document.getElementById('summary-budget');
const summarySpent = document.getElementById('summary-spent');
const summaryLeft = document.getElementById('summary-left');
const budgetBar = document.getElementById('budget-bar');

const statusMessage = document.getElementById('status-message');
const expenseDescription = document.getElementById('expense-description');
const expenseAmount = document.getElementById('expense-amount');
const expenseCategory = document.getElementById('expense-category');
const addExpenseBtn = document.getElementById('add-expense-btn');
const expenseError = document.getElementById('expense-error');
const expenseList = document.getElementById('expense-list');
const expenseEmpty = document.getElementById('expense-empty');

// ربط الأزرار بال function تبعها
setBudgetBtn.addEventListener("click", setBudget);
addExpenseBtn.addEventListener("click", addExpense);


//  تحديد الميزانية
function setBudget() {
  const newBudget = Number(budgetInput.value);

  // إذا القيمة مو رقم أو أقل من أو تساوي صفر، منعرض error ومنوقف
  if ((newBudget)=== NaN || newBudget <= 0) {
    budgetError.innerText = "Please enter a budget greater than 0";
    budgetError.classList.remove("d-none");
    return;
  }

  budgetError.classList.add("d-none");
  // منحفظ الميزانية الجديدة ومنحدث
  budget = newBudget;
  budgetInput.value = "";

  updateUI();
}


//  إضافة مصروف
function addExpense() {
  const description = expenseDescription.value;
  const amount = Number(expenseAmount.value);
  const category = expenseCategory.value;

  // ما منقدر نضيف مصروف قبل ما نحدد ميزانية
  if (budget <= 0) {
    expenseError.innerText = "Please set a valid budget first!";
    expenseError.classList.remove("d-none");
    return;
  }

  // تحقق من الوصف والمبلغ
  if (description === "" || (amount)=== NaN || amount <= 0) {
    expenseError.innerText = "Please enter a valid description and an amount greater than 0.";
    expenseError.classList.remove("d-none");
    return;
  }

  expenseError.classList.add("d-none");

  // منعمل object للمصروف ومنضيفه على المصفوفة
  const expense = {
    description: description,
    amount: amount,
    category: category
  };

  expenses.push(expense);

  // منفضي الحقول ومنرجع الفئة للقيمة الافتراضية
  expenseDescription.value = "";
  expenseAmount.value = "";
  expenseCategory.value = "Food";

  //  منعيد رسم الجدول ومنحدث الملخص
  renderExpenses();
  updateUI();
}


// 4. عرض المصاريف بالجدول
function renderExpenses() {
  // إذا ما في مصاريف منعرض رسالة empty ومنفضي الجدول
  if (expenses.length === 0) {
    expenseEmpty.classList.remove("d-none");
    expenseList.innerHTML = "";
    return;
  }

  expenseEmpty.classList.add("d-none");

  // منبني صف بالجدول لكل مصروف، وزر الحذف بياخد رقم المصروف (index)
  expenseList.innerHTML = expenses.map((expense, index) => `
    <tr>
      <td>${expense.description}</td>
      <td>${Math.trunc(expense.amount)} ₺</td>
      <td><span class="badge bg-secondary">${expense.category}</span></td>
      <td class="text-end">
        <button class="btn btn-sm btn-outline-danger" onclick="deleteExpense(${index})">
          <i class="fas fa-trash"></i> Delete
        </button>
      </td>
    </tr>
  `).join('');
}


// 5. حذف المصروف (باستخدام for)
function deleteExpense(index) {
  // منعمل مصفوفة جديدة فيها كل المصاريف ما عدا اللي بدنا نحذفه
  let newExpenses = [];

  for (let i = 0; i < expenses.length; i++) {
    if (i !== index) {
      newExpenses.push(expenses[i]);
    }
  }

  expenses = newExpenses;

  renderExpenses();
  updateUI();
}


// 6. تحديث الملخص وشريط التقدم
function updateUI() {
  // حساب مجموع المصاريف
  let totalSpent = 0;
 // المرور على جميع المصاريف الموجودة في المصفوفة
  for (let i = 0; i < expenses.length; i++) {
    // إضافة مبلغ كل مصروف إلى المجموع الكلي
    totalSpent += expenses[i].amount;
  }
  // المتبقي = الميزانية - المصروف
  const totalLeft = budget - totalSpent;

  summaryBudget.innerText = Math.trunc(budget);
  summarySpent.innerText = Math.trunc(totalSpent);
  summaryLeft.innerText = Math.trunc(totalLeft);

  // إذا ما انحددت ميزانية، منرجع كل شي للوضع الأولي
  if (budget === 0) {
    budgetBar.style.width = "0%";
    budgetBar.innerText = "0%";
    budgetBar.className = "progress-bar bg-success";
    statusMessage.innerText = "Please set a budget first.";
    statusMessage.className = "text-center fw-bold mt-3 mb-0 text-muted";
    return;
  }

  // نسبة المصروف من الميزانية (عرض الشريط ما بيتعدى 100%)
  const percentage = Math.trunc((totalSpent / budget) * 100);
  const barWidth = Math.min(percentage, 100);

  budgetBar.style.width = `${barWidth}%`;
  // عرض نسبة المصروفات داخل الشريط
  budgetBar.innerText = `${percentage}%`;
// إزالة ألوان الحالة السابقة من شريط الميزانية
  budgetBar.classList.remove("bg-success", "bg-warning", "bg-danger");
  // إزالة ألوان الحالة السابقة من رسالة الحالة
  statusMessage.classList.remove("text-success", "text-warning", "text-danger", "text-muted");

  // أقل من 80% أخضر، من 80 لـ 100 أصفر (تحذير)، فوق 100 أحمر
  if (percentage < 80) {
    budgetBar.classList.add("bg-success");
    statusMessage.innerText = "You are within your budget!";
    statusMessage.classList.add("text-success");
  } else if (percentage <= 100) {
    budgetBar.classList.add("bg-warning");
    statusMessage.innerText = "Warning: You are approaching your budget limit!";
    statusMessage.classList.add("text-warning");
  } else {
    budgetBar.classList.add("bg-danger");
    statusMessage.innerText = `Alert: You have exceeded your budget by ${Math.trunc(totalSpent - budget)} ₺!`;  // عرض رسالة تنبيه توضح مقدار المبلغ الذي تم تجاوز الميزانية به
    statusMessage.classList.add("text-danger");
  }
}