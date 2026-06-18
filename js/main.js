async function getMeal(Data) {
    try {
        const filterMeal = Data ? Data : "";
        const response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${filterMeal}`);
        
        if (response.ok) {
            const data = await response.json();
            // مررنا الداتا كاملة للدالة عشان نتأكد إنها مش null هناك
            displayMeal(data.meals);
        }
    }
    catch (err) {
        console.log("error", err);
    }
}

// 1. تعديل دالة العرض عشان تولد البيانات وتخزنها جوه الـ HTML كـ Attributes
function displayMeal(mealsData) {
    if (mealsData == null) {
        document.getElementById("recipes-container").innerHTML = `
            <div class="col-12 text-center my-5">
                <h3 class="text-muted">عذراً، لم نجد أي أكلات تطابق بحثك!</h3>
            </div>`;
        return;
    }

    let cartona = "";
    
    for (let i = 0; i < mealsData.length; i++) {
        let instructions = mealsData[i].strInstructions ? mealsData[i].strInstructions : "لا يوجد وصف متاح لهذه الأكلة.";
        let shortDescription = instructions.slice(0, 120) + "...";

        // توليد أرقام صحيحة ومضمونة هنا قبل ما الكارد يتبني
        const fakeId = parseInt(mealsData[i].idMeal) || 555;
        const calories = (fakeId % 300) + 250; 
        const protein = (fakeId % 20) + 15;    
        const carbs = (fakeId % 40) + 10;      

        // التعديل السحري: بنخزن البيانات جوه الزرار كـ data attributes عشان نسحبها فوراً بدون fetch
        cartona += `
        <div class="col-md-4 mb-4">
            <div class="card h-100 shadow-sm border-0">
                <img src="${mealsData[i].strMealThumb}" class="card-img-top" alt="${mealsData[i].strMeal}" style="height: 200px; object-fit: cover;">
                <div class="card-body">
                    <span class="badge bg-warning text-dark mb-2">${mealsData[i].strCategory || 'Meal'}</span>
                    <h5 class="card-title fw-bold">${mealsData[i].strMeal}</h5>
                    <p class="card-text text-muted small">${shortDescription}</p>
                    <button class="btn btn-danger p-2 rounded-1 w-100" 
                            data-id="${mealsData[i].idMeal}"
                            data-name="${mealsData[i].strMeal}"
                            data-calories="${calories}"
                            data-protein="${protein}"
                            data-carbs="${carbs}"
                            onclick="getlog(this)">
                        Add to Log
                    </button>
                </div>
            </div>
        </div>    
        `;
    }

    document.getElementById("recipes-container").innerHTML = cartona;
}

// 2. دالة الـ getlog المحدثة (مبنية على الـ button اللي داس عليه اليوزر مباشرة)
function getlog(button) {
    // بسحب البيانات اللي خزناها فوق من الـ dataset فوراً كـ أرقام صحيحة
    const loggedMeal = {
        id: button.dataset.id,
        name: button.dataset.name,
        calories: parseInt(button.dataset.calories),
        protein: parseInt(button.dataset.protein),
        carbs: parseInt(button.dataset.carbs)
    };

    // إضافة للـ Array
    food.push(loggedMeal);
    
    // تحديث الشاشة
    updateFoodLogUI();
}

// تشغيل الدالة أول ما الصفحة تفتح
getMeal();

const selector = document.getElementById("category-filters");
selector.addEventListener("click", (e) => {
    if (e.target.tagName === 'BUTTON' || e.target.classList.contains('btn')) {
        const selectedbtn = e.target;
        const data = selectedbtn.dataset.category; 
        getMeal(data);
    }
    document.querySelector("#scanner-section").classList.add("d-none");
        document.querySelector("#foodlog").classList.add("d-none");
    
});

const searchInput = document.getElementById("search-input");

// 1. عرفنا المتغير بره خالص بـ let عشان قيمته تتغير وعشان يفضل عايش بين الضغطات
let timer;

searchInput.addEventListener("input", (e) => {
    const value = e.target.value;
    
    // 2. بنمسح التايمر القديم (لو موجود) أول ما المستخدم يكتب حرف جديد
    clearTimeout(timer);

    // 3. بنعمل تايمر جديد وبنخزنه في نفس المتغير اللي بره
    timer = setTimeout(() => {
        if (value.trim() !== "") {
            getMeal(value);
        } else {
            // حركة صايعة: لو المستخدم مسح السيرش خالص، يرجع يجيب الأكل المتنوع تلقائي
            getMeal(""); 
        }
    }, 500); // نص ثانية انتظار
});


async function getProductByBarcode(barcode) {
    try {
        // استخدام api/v2 الأضمن والمستقر جداً مع المنتجات المحلية
        const response = await fetch(`https://world.openfoodfacts.org/api/v2/product/${barcode}.json`);
        
        if (response.ok) {
            const data = await response.json();
            
            // في v2 الـ status بتكون 1 لو المنتج موجود و 0 لو مش موجود
            if (data.status === 1) {
                const product = data.product;
                
                console.log("المنتج اتلقى بنجاح:", product);
                displayScannedProduct(product);
                
            } else {
                console.log("المنتج مش موجود في قاعدة البيانات");
                
            }
        } 
    }
    catch (err) {
        console.log("error", err);
    }
}




const scan =document.querySelector("#scan");
const mealsContainer=document.querySelector("#meals")
const mealSelector = document.querySelector("#meal");
const log =document.querySelector("#log")
const foodLog=document.querySelector("#foodlog")
mealSelector.addEventListener("click",(e)=>{

    if(mealsContainer.classList.contains("d-none")){
mealsContainer.classList.remove("d-none")
    }

foodLog.classList.add("d-none");
    mealSelector.classList.replace("passive","active");
    scan.classList.add("passive");
        log.classList.replace("active","passive")

    if(scan.classList.contains("active")){
    scan.classList.replace("active","passive")
    }
})

scan.addEventListener("click",(e)=>{

mealsContainer.classList.add("d-none");
foodLog.classList.add("d-none");
scan.classList.add("active")
scan.classList.replace("passive","active")
log.classList.replace("active","passive")
mealSelector.classList.replace("active","passive");
document.querySelector("#scanner-section").classList.remove("d-none");
})


log.addEventListener("click",(e)=>{

mealsContainer.classList.add("d-none");
document.querySelector("#scanner-section").classList.add("d-none");

if(log.classList.contains("passive")){
log.classList.replace("passive","active")}
else{

log.classList.add("active");}

if(mealSelector.classList.contains("active")){
mealSelector.classList.replace("active","passive");}


if(scan.classList.contains("active")){
scan.classList.replace("active","passive");}
foodLog.classList.remove("d-none");


})

async function getProductByBarcode(barcode) {
    try {
        // استخدام v2 المستقرة للمنتجات العربية والمحلية
        const response = await fetch(`https://world.openfoodfacts.org/api/v2/product/${barcode}.json`);
        
        if (response.ok) {
            const data = await response.json();
            
            if (data.status === 1) {
                const product = data.product;
                displayScannedProduct(product);
            } 
            else if (data.status === 0 && data.status_verbose && data.status_verbose.includes("beauty")) {
                showCustomError("هذا المنتج ينتمي لمستحضرات التجميل، الـ API يدعم المواد الغذائية فقط!");
            } 
            else {
                showCustomError("عذراً، هذا المنتج غير مسجل أو الباركود خاطئ!");
            }
        } else {
            showCustomError("حدث خطأ في السيرفر، برجاء المحاولة لاحقاً.");
        }
    }
    catch (err) {
        console.log("error", err);
        showCustomError("فشل الاتصال بالإنترنت لجلب بيانات المنتج.");
    }
}

function displayScannedProduct(product) {
    const productCard = document.getElementById("product-card");
    const placeholder = document.getElementById("product-placeholder");
    
    document.getElementById("product-img").src = product.image_url || "https://placehold.co/400x400?text=No+Image";
    document.getElementById("product-brand").innerText = product.brands || "ماركة غير معروفة";
    document.getElementById("product-title").innerText = product.product_name_ar || product.product_name || "منتج بدون اسم";
    document.getElementById("product-ingredients").innerText = product.ingredients_text_ar || product.ingredients_text || "المكونات غير متوفرة لهذا المنتج.";

    placeholder.classList.add("d-none");
    productCard.classList.remove("d-none");
}

function showCustomError(message) {
    const productCard = document.getElementById("product-card");
    const placeholder = document.getElementById("product-placeholder");
    
    productCard.classList.add("d-none");
    placeholder.classList.remove("d-none");
    
    placeholder.innerHTML = `
        <div class="alert alert-warning border-0 shadow-sm p-4">
            <i class="bi bi-exclamation-triangle d-block display-4 mb-2 text-warning"></i>
            <p class="fs-5 m-0 fw-bold text-dark">${message}</p>
        </div>
    `;
}

// إيفينت استقبال الباركود من السكنر بالضغط على Enter
const barcodeInput = document.getElementById("barcode-input");
barcodeInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        const barcodeValue = e.target.value.trim();
        if (barcodeValue !== "") {
            getProductByBarcode(barcodeValue);
            e.target.value = ""; // تفريغ الخانة للقراءة القادمة
        }
    }
});




// 1. مصفوفة السجل الفاضية
let food = [];

// 2. دالة استقبال الأكلة وإضافتها للسجل


// 3. دالة تحديث الواجهة وحساب العدادات اليومية
function updateFoodLogUI() {
    const logTableBody = document.getElementById('log-table-body');
    
    if(!logTableBody) return; // حماية لو العنصر مش موجود في الصفحة الحالية
    
    logTableBody.innerHTML = '';
    
    let totalCalories = 0;
    let totalProtein = 0;
    let totalCarbs = 0;

    food.forEach((item, index) => {
        // تأكيد تحويل القيم لأرقام صريحة لمنع الـ NaN
        const cal = Number(item.calories) || 0;
        const prot = Number(item.protein) || 0;
        const carb = Number(item.carbs) || 0;

        totalCalories += cal;
        totalProtein += prot;
        totalCarbs += carb;

        logTableBody.innerHTML += `
            <tr>
                <td class="fw-bold">${item.name}</td>
                <td><span class="badge bg-danger">${cal} kcal</span></td>
                <td>${prot}g</td>
                <td>${carb}g</td>
                <td>
                    <button class="btn btn-sm btn-outline-danger" onclick="removeFromLog(${index})">
                        <i class="bi bi-trash"></i>
                    </button>
                </td>
            </tr>
        `;
    });

    // التحديث بأرقام نظيفة ومضمونة 100%
    if(document.getElementById('total-calories-text')) document.getElementById('total-calories-text').innerText = totalCalories;
    if(document.getElementById('total-protein-text')) document.getElementById('total-protein-text').innerText = totalProtein;
    if(document.getElementById('total-carbs-text')) document.getElementById('total-carbs-text').innerText = totalCarbs;
}

// 4. دالة الحذف من السجل (عشان لو المستخدم حب يمسح أكلة)
function removeFromLog(index) {
    food.splice(index, 1); // مسح العنصر بالـ index بتاعه
    updateFoodLogUI();     // إعادة تحديث الشاشة والعدادات
}