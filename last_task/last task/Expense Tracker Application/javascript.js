// هون منخزن المصاريف وبالبداية array فاضية
let expenses = [];


// ربط عناصر الصفحة بمتغيرات
const description = document.getElementById('description');
const amount = document.getElementById('amount');
const category = document.getElementById('category');
const addBtn = document.getElementById('add-btn');
const errorMsg = document.getElementById('error-msg');
const tbody = document.getElementById('expense-list');
const emptyMsg = document.getElementById('empty-msg');
const totalEl = document.getElementById('total-expenses');
const filterEl = document.getElementById('filter');

//  لما نكبس على الزر أو نغير الفلتر
addBtn.addEventListener("click", addExpense);
filterEl.addEventListener("change", renderExpenses);

// إضافة مصروف جديد
function addExpense() {
    const desc = description.value;
    const amt = Number(amount.value);
    const cat = category.value;

    // إذا الوصف فاضي أو المبلغ صفر أو أقل، منعرض رسالة خطأ ومنوقف
    if (desc === "" || amt <= 0) {
        errorMsg.innerText = "Please enter a description and an amount greater than 0";
        errorMsg.classList.remove("d-none");
        return;
    }

    errorMsg.classList.add("d-none");

    // منضيف المصروف الجديد على المصفوفة
    expenses.push({
        description: desc,
        amount: amt,
        category: cat
    });

    description.value = "";
    amount.value = "";
    renderExpenses();
}

// عرض المصاريف بالجدول (مع الفلترة وحساب المجموع)
function renderExpenses() {
    tbody.innerHTML = "";
    // شو مختار بقائمة الفلتر؟ إذا "All" منعرض الكل، وإذا لأ منعرض بس هاي الفئة.
    // المصفوفة الأصلية expenses ما بتتغير، بس منطلع نسخة مفلترة منها.
    const selected = filterEl.value;
    let visibleExpenses;

    // منعمل Array فاضية، ومنحط فيها بس المصاريف اللي بتطابق الفلتر
    visibleExpenses = [];

    // منلف على كل المصاريف وحدة وحدة
    for (let i = 0; i < expenses.length; i++) {
        // إذا الفلتر "All" أو فئة المصروف هي نفسها الفئة المختارة، منضيفه
        if (selected === "All" || expenses[i].category === selected) {
            visibleExpenses.push(expenses[i]);
        }
    }
    // المجموع بينحسب من 
    // array المفلترة
    let total = 0;

    visibleExpenses.forEach(function (expense) {
        tbody.innerHTML += `<tr>
            <td>${expense.description}</td>
            <td>${expense.amount}</td>
            <td>${expense.category}</td>
            <td></td>
        </tr>`;
        total = total + expense.amount;
    });

    totalEl.innerHTML = total;

      // إذا الليستة فاضية منعرض رسالة "No expenses yet"
    if (visibleExpenses.length === 0) {
        // منشيل الكلاس d-none  فالرسالة بتظهر  "No expenses yet"
        emptyMsg.classList.remove("d-none");
    } else {
        // في مصاريف، فمنرجع الكلاس (d-none) والرسالة بتختفي
        emptyMsg.classList.add("d-none");
    }

    // زر المسح: بيمسح كل المصاريف
    const clearBtn = document.getElementById('clear-btn');

clearBtn.addEventListener("click", function () {
    expenses = [];
    renderExpenses();
});
}


renderExpenses();