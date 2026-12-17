// هون منخزن المنتجات، وبالبداية array فاضية
let items = [];

// ربط عناصر الصفحة بمتغيرات
const itemName = document.getElementById('item-name');
const itemQuantity = document.getElementById('item-quantity');
const itemPrice = document.getElementById('item-price');
const addItemBtn = document.getElementById('add-item-btn');
const itemError = document.getElementById('item-error');
const itemList = document.getElementById('item-list');
const itemEmpty = document.getElementById('item-empty');
const grandTotal = document.getElementById('grand-total');

addItemBtn.addEventListener("click", addItem);

// إضافة منتج جديد
function addItem() {
    const name = itemName.value;
    const quantity = Number(itemQuantity.value);
    const price = Number(itemPrice.value);

    // تحقق: الاسم مو فاضي، والكمية والسعر أكبر من صفر
    if (name === "" || quantity <= 0 || price <= 0) {
        itemError.innerText = "Please enter a name, a quantity and a price greater than 0";
        itemError.classList.remove("d-none");
        return;
    }

    itemError.classList.add("d-none");

    // منضيف بس الاسم والكمية والسعر
    items.push({
        name: name,
        quantity: quantity,
        price: price
    });

    itemName.value = "";
    itemQuantity.value = "";
    itemPrice.value = "";

    renderItems();
}

// عرض المنتجات بالجدول وحساب المجموع الكلي
function renderItems() {
    itemList.innerHTML = "";

    // المجموع الكلي بيبدأ من صفر
    let total = 0;

   
    items.forEach(function (item, index) {
        // مجموع الصف = الكمية × السعر
        const rowTotal = item.quantity * item.price;
        total += rowTotal;

        itemList.innerHTML += `<tr>
            <td>${item.name}</td>
            <td>${item.quantity}</td>
            <td>${item.price} ₺</td>
            <td>${rowTotal} ₺</td>
            <td>
                <button class="btn btn-sm btn-danger py-0 px-2" onclick="deleteItem(${index})">
                    <i class="fa-solid fa-trash"></i>
                </button>
            </td>
        </tr>`;
    });

    grandTotal.innerText = total;

    // إذا القائمة فاضية منعرض رسالة الفراغ
    if (items.length === 0) {
        itemEmpty.classList.remove("d-none");
    } else {
        itemEmpty.classList.add("d-none");
    }
}



// منحذف المنتج حسب رقمه (index)، ومنعمل مصفوفة جديدة ما بيكون فيها هالمنتج
function deleteItem(index) {

    // منعمل مصفوفة فاضية لنحط فيها المنتجات اللي ما بدنا نحذفها
    let newList = [];

    // منمر على كل المنتجات الموجودة بالمصفوفة الأصلية
    for (let i = 0; i < items.length; i++) {

        // إذا رقم المنتج مو نفس الرقم اللي بدنا نحذفه
        if (i !== index) {

            // منضيف هالمنتج على المصفوفة الجديدة
            newList.push(items[i]);
        }
    }

    // منستبدل المصفوفة القديمة بالمصفوفة الجديدة اللي ما عاد فيها المنتج المحذوف
    items = newList;

    // منحدث عرض المنتجات بالصفحة لحتى تظهر التغييرات
    renderItems();
}

renderItems();