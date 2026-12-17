
// مصفوفة المهام بالبداية فاضية
let tasks = [];

// ربط عناصر الصفحة
const taskInput = document.getElementById('task-input');
const taskPriority = document.getElementById('task-priority');
const taskDate = document.getElementById('task-date');
const addTaskBtn = document.getElementById('add-task-btn');
const taskError = document.getElementById('task-error');
const taskList = document.getElementById('task-list');
const taskEmpty = document.getElementById('task-empty');


addTaskBtn.addEventListener("click", addTask);

function addTask() {
    const description = taskInput.value;
    const priority = taskPriority.value;
    const date = taskDate.value;

    //لازم وصف المهمة وتاريخ 
    if (description === "" || date === "") {
        taskError.innerText =
            "Please enter a task description and select a due date.";

        taskError.classList.remove("d-none");
        return;
    }

    taskError.classList.add("d-none");

    // منضيف المهمة (completed = false يعني لسا ما خلصت)
    tasks.push({
        description: description,
        priority: priority,
        date: date,
        completed: false
    });

    taskInput.value = "";
    taskPriority.value = "medium";
    taskDate.value = "";

    renderTasks();
}

function renderTasks() {
    taskList.innerHTML = "";

    // ترتيب الأولوية: الرقم الأصغر بيطلع أول
    const priorityOrder = {
        high: 1,
        medium: 2,
        low: 3
    };

    // ترتيب المهام حسب الأولوية
    tasks.sort(function (a, b) {
        return priorityOrder[a.priority] - priorityOrder[b.priority];
    });

    // عرض المهام
    tasks.forEach(function (task) {
        // لون الشارة (badge) حسب الأولوية
        let badgeClass = "";

        if (task.priority === "high") {
            badgeClass = "bg-danger";
        } else if (task.priority === "medium") {
            badgeClass = "bg-warning text-dark";
        } else {
            badgeClass = "bg-success";
        }

        // إذا المهمة خلصت منشطب النص ومنخليه رمادي
        const textStyle = task.completed
            ? "text-decoration-line-through text-muted"
            : "";

        const isChecked = task.completed ? "checked" : "";

        taskList.innerHTML += `
            <li class="list-group-item d-flex align-items-center">

                <input
                    type="checkbox"
                    class="form-check-input me-3 task-checkbox"
                    ${isChecked}
                >

                <div class="flex-grow-1">
                    <div class="${textStyle}">${task.description}</div>
                    <small class="text-muted">Due: ${task.date}</small>
                </div>

                <span class="badge ${badgeClass} me-3">
                    ${task.priority.toUpperCase()}
                </span>

                <span
                    class="fa fa-times text-danger delete-task"
                    style="cursor: pointer"
                    role="button"
                ></span>

            </li>
        `;
    });

   // منضيف event listener لكل الـ checkboxes يلي موجودين بقائمة المهام
taskList.querySelectorAll(".task-checkbox").forEach(
    function (checkbox, index) { // منمر على كل checkbox، ومنعرف رقمو بالترتيب
        checkbox.addEventListener("click", function () { // منستنى المستخدم يكبس على الـ checkbox
            toggleTask(index); // منبعت رقم المهمة للدالة مشان نغير حالتها
        });
    }
);

    // منضيف event listener لكل أزرار الحذف الموجودة بقائمة المهام
taskList.querySelectorAll(".delete-task").forEach(
    function (button, index) { // منمر على كل زر حذف ومنعرف رقمو بالترتيب
        button.addEventListener("click", function () { // منستنى المستخدم يكبس على زر الحذف
            deleteTask(index); // منبعت رقم المهمة للدالة مشان تحذفها
        });
    }
);

    // منعرض أو منخبي رسالة input
    if (tasks.length === 0) {
        taskEmpty.classList.remove("d-none");
    } else {
        taskEmpty.classList.add("d-none");
    }
}

// منبدل حالة المهمة: إذا كانت منجزة منخليها غير منجزة، والعكس
function toggleTask(index) { // منستقبل رقم المهمة يلي بدنا نغير حالتها
    tasks[index].completed = !tasks[index].completed; // منقلب حالة المهمة: true بتصير false، وfalse بتصير true
    renderTasks(); // منعيد عرض المهام عالصفحة مشان تظهر الحالة الجديدة
}
// حذف مهمة
function deleteTask(index) { // منستقبل رقم المهمة يلي بدنا نحذفها
    let newTasks = []; // منعمل مصفوفة فاضية لنحط فيها المهام يلي بدنا نخليها

    for (let i = 0; i < tasks.length; i++) { // منمر على كل المهام من أول عنصر لآخر عنصر
        if (i !== index) { // إذا رقم العنصر الحالي مو نفس رقم المهمة يلي بدنا نحذفها
            newTasks.push(tasks[i]); // منضيف المهمة للمصفوفة الجديدة لأنو بدنا نخليها
        }
    }

    tasks = newTasks; // منستبدل المصفوفة القديمة بالجديدة يلي ما عاد فيها المهمة المحذوفة

    renderTasks(); // منعيد عرض المهام عالصفحة بعد الحذف
}

// عرض المهام عند فتح الصفحة
renderTasks();
