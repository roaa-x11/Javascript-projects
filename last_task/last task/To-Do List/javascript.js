// مصفوفة المهام
let tasks = [];
 

// ربط عناصر الصفحة
const taskInput = document.getElementById("task-input");
const taskDate = document.getElementById("task-date");
const addTaskBtn = document.getElementById("add-task-btn");
const taskError = document.getElementById("task-error");
const filterStatus = document.getElementById("filter-status");
const sortOrder = document.getElementById("sort-order");
const taskCount = document.getElementById("task-count");
const taskList = document.getElementById("task-list");
const taskEmpty = document.getElementById("task-empty");
 

addTaskBtn.addEventListener("click", addTask);
filterStatus.addEventListener("change", renderTasks);
sortOrder.addEventListener("change", renderTasks);



function addTask() {
  const description = taskInput.value;
  const date = taskDate.value;
 
  if (description === "" || date === "") {
    taskError.innerText = "Please enter a task and a due date";
    taskError.classList.remove("d-none");
    return;
  }
 
  taskError.classList.add("d-none");
 
  tasks.push({
    description: description,
    date: date,
    completed: false,
  });
 
  taskInput.value = "";
  taskDate.value = "";
 
  renderTasks();
}
 
function renderTasks() {
  taskList.innerHTML = "";
 
// الفلترة: منحط بمصفوفة visibleTasks المهام اللي بتناسب الحالة المختارة من القائمة

// منعمل مصفوفة فاضية لنحط فيها المهام اللي بدنا نعرضها
const visibleTasks = [];

// منجيب الحالة اللي اختارها المستخدم من قائمة الفلترة
const status = filterStatus.value;

// منمر على كل المهام الموجودة بمصفوفة tasks
tasks.forEach(function (task) {

  // إذا المستخدم اختار عرض كل المهام
  if (status === "all") {

    // منضيف المهمة على المصفوفة لحتى تنعرض
    visibleTasks.push(task);

  // إذا اختار المهام اللي لسا ما اكتملت، ومنتأكد إنو المهمة مو مكتملة
  } else if (status === "active" && task.completed === false) {

    // منضيف المهمة على المصفوفة
    visibleTasks.push(task);

  // إذا اختار المهام المكتملة، ومنتأكد إنو المهمة مكتملة
  } else if (status === "completed" && task.completed === true) {

    // منضيف المهمة على المصفوفة
    visibleTasks.push(task);
  }
});
//  الترتيب: منرتب المهام الموجودة بـ visibleTasks حسب التاريخ

// الـ sort بيقارن بين مهمتين، إذا الناتج سالب بتتقدم المهمة الأولى، وإذا موجب بتتقدم التانية

// منستخدم sort لحتى نرتب المهام حسب التاريخ
visibleTasks.sort(function (a, b) {

  // إذا المستخدم اختار الترتيب التصاعدي (asc)
  if (sortOrder.value === "asc") {

    // منحول تاريخ كل مهمة لتاريخ حقيقي، ومنطرح التاريخين من بعض
    // إذا طلع الناتج سالب، المهمة a بتجي قبل المهمة b
    // يعني التاريخ الأقرب بيجي أول
    return new Date(a.date) - new Date(b.date);

  } else {

    // إذا المستخدم اختار الترتيب التنازلي، منعكس عملية الطرح
    // يعني التاريخ الأبعد بيجي أول
    return new Date(b.date) - new Date(a.date);
  }

});
//  رسم الصفوف
visibleTasks.forEach(function (task) {

    // منضيف كل مهمة على قائمة المهام
    taskList.innerHTML += `
      <li class="list-group-item d-flex align-items-center">

        <!-- مربع تحديد إذا المهمة مكتملة أو لا -->
        <input type="checkbox" class="form-check-input me-3" ${task.completed ? "checked" : ""}>

        <!-- قسم الوصف والتاريخ -->
        <div class="flex-grow-1">

          <!-- منعرض وصف المهمة، وإذا مكتملة منشطب عليها -->
          <div class="${task.completed ? "text-decoration-line-through text-muted" : ""}">${task.description}</div>

          <!-- منعرض تاريخ المهمة -->
          <small class="text-muted">Due: ${task.date}</small>

        </div>

        <!-- زر حذف المهمة -->
        <span class="fa fa-times text-danger" style="cursor:pointer" onclick="deleteTask(${task.id})"></span>

      </li>`;
});



taskList.addEventListener("click", function (event) {

    // منتحقق إذا العنصر اللي انكبس عليه هو مربع الاختيار
    if (event.target.classList.contains("form-check-input")) {

        // منجيب كل مربعات الاختيار الموجودة بقائمة المهام
        const checkboxes = taskList.getElementsByClassName("form-check-input");

        // منمر على مربعات الاختيار لحتى نعرف أي واحد انكبس عليه
        for (let i = 0; i < checkboxes.length; i++) {

            // إذا لقينا مربع الاختيار اللي انكبس عليه
            if (checkboxes[i] === event.target) {

                // منجيب المهمة المقابلة إله من المهام المعروضة
                const task = visibleTasks[i];

                // إذا لقينا المهمة، منغير حالتها
                if (task) {
                    toggleTask(task.id);
                }

                // منوقف الحلقة لأننا لقينا مربع الاختيار المطلوب
                break;
            }
        }
    }
});
 
//  العداد: منعد كل المهام، ومنعد المنجزة لحالها
  let completedCount = 0;
  tasks.forEach(function (task) {
    if (task.completed === true) {
      completedCount = completedCount + 1;
    }
  });
  taskCount.innerText = tasks.length + " tasks, " + completedCount + " completed";
 // رسالة الليستة الفاضية: إذا ما في مهام لعرضها منفتح الرسالة
  if (visibleTasks.length === 0) {
    taskEmpty.classList.remove("d-none");
  } else {
    taskEmpty.classList.add("d-none");
  }

}
// منغير حالة المهمة حسب رقمها (id)
function toggleTask(id) {

    // منمر على كل المهام الموجودة بالمصفوفة
    tasks.forEach(function (task) {

        // إذا رقم المهمة الحالية بيساوي الرقم اللي وصل للدالة
        if (task.id === id) {

            // منقلب حالة المهمة: إذا كانت false بتصير true، وإذا true بتصير false
            //يعني كل ما نضغط على الـ checkbox، حالة المهمة بتنعكس
            task.completed = !task.completed;
        }
    });

    // منحدث عرض المهام على الشاشة بعد ما غيرنا الحالة
    renderTasks();
}

// حذف المهمة: منحط بـ remaining كل المهام ما عدا المهمة المطلوب حذفها
function deleteTask(id) { // منمرر رقم المهمة يلي بدنا نحذفها
  const remaining = []; // منعمل مصفوفة فاضية لنحط فيها المهام يلي رح تضل

  tasks.forEach(function (task) { // منمر على كل مهمة موجودة بمصفوفة tasks
    if (task.id !== id) { // إذا رقم المهمة مو نفس الرقم يلي بدنا نحذفه
      remaining.push(task); // منضيف المهمة للمصفوفة الجديدة لأنو بدنا نخليها
    }
  });

  tasks = remaining; // منستبدل المصفوفة القديمة بالجديدة يلي ما عاد فيها المهمة المحذوفة
  renderTasks(); // منعرض المهام من جديد عالصفحة بعد الحذف
}

renderTasks();
