// عناصر المهام
const taskInput = document.getElementById("task-input");
const taskDate = document.getElementById("task-date");
const addTaskBtn = document.getElementById("add-task-btn");
const taskError = document.getElementById("task-error");
const taskList = document.getElementById("task-list");
const taskEmpty = document.getElementById("task-empty");

// عناصر الملاحظات
const noteTitle = document.getElementById("note-title");
const noteBody = document.getElementById("note-body");
const addNoteBtn = document.getElementById("add-note-btn");
const noteError = document.getElementById("note-error");
const noteList = document.getElementById("note-list");
const noteEmpty = document.getElementById("note-empty");

// عناصر المواعيد, الفعاليات
const eventName = document.getElementById("event-name");
const eventPlace = document.getElementById("event-place");
const eventDate = document.getElementById("event-date");
const eventTime = document.getElementById("event-time");
const addEventBtn = document.getElementById("add-event-btn");
const eventError = document.getElementById("event-error");
const eventList = document.getElementById("event-list");
const eventEmpty = document.getElementById("event-empty");


// tasks
addTaskBtn.addEventListener("click", function () {
    const text = taskInput.value;
    const date = taskDate.value;

    // التحقق من الأخطاء
    if (text === "") {
        taskError.innerHTML = "Please enter a task.";
        taskError.className = "text-danger mt-3 mb-0";
        return;
    }
    taskError.className = "text-danger mt-3 mb-0 d-none";

    // منعمل عنصر li جديد
    const li = document.createElement("li");
    li.className = "list-group-item d-flex justify-content-between align-items-center";

    // نص المهمة، ومعه تاريخ الاستحقاق إذا انكتب
    const span = document.createElement("span");
    span.innerHTML = date ? text + " (Due: " + date + ")" : text;

    const deleteBtn = document.createElement("button");
    deleteBtn.innerHTML = "Delete";
    deleteBtn.className = "btn btn-sm btn-danger";

    // الحذف button
    deleteBtn.addEventListener("click", function () {
        li.remove();
        if (taskList.children.length === 0) {
            taskEmpty.className = "text-muted text-center mt-4";
        }
    });

    //  العناصر منضيفها للقائمة
    li.append(span);
    li.append(deleteBtn);
    taskList.append(li);

    // منخبي رسالة empty 
    // ومنفضي  input
    taskEmpty.className = "text-muted text-center mt-4 d-none";
    taskInput.value = "";
    taskDate.value = "";
});


// notes
addNoteBtn.addEventListener("click", function () {
    const title = noteTitle.value;
    const body = noteBody.value;

    if (title === "" || body === "") {
        noteError.innerHTML= "Please fill in the title and the note.";
        noteError.className = "text-danger mt-3 mb-0";
        return;
    }
    noteError.className = "text-danger mt-3 mb-0 d-none";

    // منبني (card) للملاحظة (note)
    const col = document.createElement("div");
    col.className = "col-12 col-md-6 col-lg-4";

    const card = document.createElement("div");
    card.className = "card h-100";

    const cardBody = document.createElement("div");
    cardBody.className = "card-body";

    const h5 = document.createElement("h5");
    h5.className = "card-title";
    h5.textContent = title;

    const p = document.createElement("p");
    p.className = "card-text";
    p.textContent = body;

    const deleteBtn = document.createElement("button");
    deleteBtn.innerHTML = "Delete";
    deleteBtn.className = "btn btn-sm btn-danger";

  deleteBtn.addEventListener("click", function () {
    // لما نكبس على زر الحذف، منحذف العنصر col من الصفحة
    col.remove();

    // إذا ما ضل في أي عنصر بقائمة الملاحظات
    if (noteList.children.length === 0) {
       
        noteEmpty.className = "text-muted text-center mt-4";
    }
});

    cardBody.append(h5);
    cardBody.append(p);
    cardBody.append(deleteBtn);
    card.append(cardBody);
    col.append(card);
    noteList.append(col);

    // منخبي رسالة empty 
    // ومنفضي  input
    noteEmpty.className = "text-muted text-center mt-4 d-none";
    noteTitle.value = "";
    noteBody.value = "";
});


// events
addEventBtn.addEventListener("click", function () {
    const name = eventName.value;
    const place = eventPlace.value;
    const date = eventDate.value;
    const time = eventTime.value;

    // المكان اختياري، والباقي إجباري
    if (name === "" || date === "" || time === "") {
        eventError.innerHTML = "Please fill in the event name, date and time.";
        eventError.className = "text-danger mt-3 mb-0";
        return;
    }
    eventError.className = "text-danger mt-3 mb-0 d-none";

    // منعمل صف جديد بالجدول
    const tr = document.createElement("tr");

    // خلايا الجدول: الفعالية، التاريخ، الوقت، المكان
    const values = [name, date, time, place === "" ? "-" : place];
    values.forEach(function (value) {
        const td = document.createElement("td");
        td.innerHTML = value;
        tr.append(td);
    });

    //  زر الحذف
    const deleteTd = document.createElement("td");
    const deleteBtn = document.createElement("button");
    deleteBtn.innerHTML = "Delete";
    deleteBtn.className = "btn btn-sm btn-danger";

    deleteBtn.addEventListener("click", function () {
        tr.remove();
        if (eventList.children.length === 0) {
            eventEmpty.className = "text-muted text-center mt-4";
        }
    });

    deleteTd.append(deleteBtn);
    tr.append(deleteTd);
    eventList.append(tr);

    // منخبي رسالة empty
    //  ومنفضي input
    eventEmpty.className = "text-muted text-center mt-4 d-none";
    eventName.value = "";
    eventPlace.value = "";
    eventDate.value = "";
    eventTime.value = "";
});