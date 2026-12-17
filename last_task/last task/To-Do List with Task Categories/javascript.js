// هون منخزن كل المهام
let tasks = [];


const taskInput = document.getElementById("task-input");        
const taskCategory = document.getElementById("task-category");  
const addTaskBtn = document.getElementById("add-task-btn");      
const taskError = document.getElementById("task-error");         
const filterCategory = document.getElementById("filter-category"); 
const taskGroups = document.getElementById("task-groups");       
const taskEmpty = document.getElementById("task-empty");        


addTaskBtn.addEventListener("click", addTask);
// لما نغير الفلتر بينفذ renderTasks ويعرض من جديد
filterCategory.addEventListener("change", renderTasks);

// دالة إضافة مهمة جديدة
function addTask() {
    const description = taskInput.value;   // منجيب النص اللي كتبه المستخدم
    const category = taskCategory.value;   // منجيب الفئة اللي اختارها

    // إذا الخانة فاضية
    if (description === "") {
        taskError.innerText = "Please enter a task description"; // منكتب رسالة الخطأ
        taskError.classList.remove("d-none");                    // منظهر الرسالة
        return;                                                  // منوقف الدالة هون
    }

    taskError.classList.add("d-none"); // منخبي رسالة الخطأ (لأنو المدخل صح)

    // منضيف المهمة الجديدة للمصفوفة
    tasks.push({
        description: description, // نص المهمة
        category: category,       // فئتها
        completed: false          // بالبداية مو منجزة
    });

    taskInput.value = "";        // منفضي خانة الكتابة
    taskCategory.value = "Work"; // منرجع الفئة لـ Work

    renderTasks(); // منعرض المهام من جديد
}

// دالة عرض المهام حسب الفلتر
function renderTasks() {
    taskGroups.innerHTML = ""; // منمسح العرض القديم

    const selectedFilter = filterCategory.value;            // الفلتر المختار هلأ
    const categories = ["Work", "Personal", "Shopping"];    // الفئات بالترتيب
    let totalVisibleTasks = 0;                              // عداد للمهام الظاهرة
    const visibleIndexes = [];                              // هون منخزن الأرقام الحقيقية للمهام بنفس ترتيب ظهورها

    // لفة على الفئات
    for (let i = 0; i < categories.length; i++) {
        const category = categories[i]; // الفئة الحالية

        // إذا في فلتر مختار وهي مو الفئة المطلوبة، منتخطاها
        if (selectedFilter !== "All" && selectedFilter !== category) {
            continue;
        }

        let categoryHtml = ""; // هون منجمع HTML تبع مهام هالفئة

        // لفة على كل المهام
        for (let j = 0; j < tasks.length; j++) {
            // إذا المهمة من الفئة الحالية
            if (tasks[j].category === category) {
                totalVisibleTasks++;            // منزيد العداد
                visibleIndexes.push(j);         // منخزن الرقم الحقيقي j بنفس ترتيب ظهور المهمة
                const task = tasks[j];          // منحط المهمة بمتغير

                let completedClass = ""; // كلاس الشطب (فاضي بالبداية)
                let isChecked = "";      // علامة الصح (فاضية بالبداية)

                // إذا المهمة منجزة
                if (task.completed === true) {
                    completedClass = "text-decoration-line-through text-muted"; // شطب ولون رمادي
                    isChecked = "checked";                                      // checkbox 
                }

                // منبني HTML تبع المهمة ومنزيده لـ categoryHtml
                categoryHtml += `
                    <li class="list-group-item d-flex align-items-center justify-content-between">
                        <div>
                            <input type="checkbox" class="form-check-input me-3 task-checkbox" ${isChecked}>
                            <span class="${completedClass}">${task.description}</span>
                        </div>
                        <i class="fa fa-times text-danger delete-task" style="cursor:pointer"></i>
                    </li>
                `;
            }
        }

        // إذا في مهام بهالفئة، منعرضها مع عنوان الفئة
        if (categoryHtml !== "") {
            taskGroups.innerHTML += `
                <h5 class="mt-4 pb-2 border-bottom">${category}</h5>
                <ul class="list-group">
                    ${categoryHtml}
                </ul>
            `;
        }
    }

    // إذا ما في ولا مهمة ظاهرة، منظهر رسالة "ما في مهام"
    if (totalVisibleTasks === 0) {
        taskEmpty.classList.remove("d-none");
    } else {
        taskEmpty.classList.add("d-none"); // وإلا منخبيها
    }

    // ربط مربعات الصح
    // checkbox هو العنصر، position هو ترتيبه على الشاشة (0، 1، 2...)
    taskGroups.querySelector(".task-checkbox").forEach(function (checkbox, position) {
        checkbox.addEventListener("change", function () {
            const taskIndex = visibleIndexes[position]; // منجيب الرقم الحقيقي من المصفوفة
            toggleTask(taskIndex);                      // منبدّل حالة المهمة
        });
    });

    // ربط أزرار الحذف (نفس الفكرة)
    taskGroups.querySelectorAll(".delete-task").forEach(function (button, position) {
        button.addEventListener("click", function () {
            const taskIndex = visibleIndexes[position]; // الرقم الحقيقي
            deleteTask(taskIndex);                      // منحذف المهمة
        });
    });
}

// دالة تبديل الحالة (منجزة / مو منجزة)
function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed; // منعكس القيمة: true صارت false والعكس
    renderTasks();                                    // منعرض من جديد
}

// دالة حذف مهمة
function deleteTask(index) {
    const newTasks = []; // مصفوفة جديدة

    // لفّة على كل المهام
    for (let i = 0; i < tasks.length; i++) {
        // منحط بالمصفوفة الجديدة كل المهام إلا المهمة اللي بدنا نحذفها
        if (i !== index) {
            newTasks.push(tasks[i]);
        }
    }

    tasks = newTasks; // منبدل المصفوفة القديمة بالجديدة
    renderTasks();    // منعرض من جديد
}