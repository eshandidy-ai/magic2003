// ===================================================
// 1. وظيفة تبديل التبويبات (لتسجيل الدخول/التسجيل)
// ===================================================
function switchTab(formId) {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const loginBtn = document.querySelector('.tab-btn:nth-child(1)');
    const registerBtn = document.querySelector('.tab-btn:nth-child(2)');

    // إخفاء الكل
    loginForm.classList.remove('active');
    registerForm.classList.remove('active');
    loginBtn.classList.remove('active');
    registerBtn.classList.remove('active');

    // إظهار المطلوب
    if (formId === 'login') {
        loginForm.classList.add('active');
        loginBtn.classList.add('active');
    } else if (formId === 'register') {
        registerForm.classList.add('active');
        registerBtn.classList.add('active');
    }
}

// ===================================================
// 2. وظائف الانتقال (للتجربة البصرية والحماية الجزئية)
// ===================================================

// وظيفة التعامل مع تسجيل الدخول
function handleLogin(event) {
    event.preventDefault(); // يوقف إعادة تحميل الصفحة الافتراضية
    
    // محاكاة تسجيل الدخول الناجح
    // في هذا الإصدار التجريبي، نفترض أن الدخول دائماً ينجح وينقل إلى لوحة المدرب
    window.location.href = 'dashboard-trainer.html'; 
}

// وظيفة التعامل مع التسجيل الجديد
function handleRegister(event) {
    event.preventDefault(); // يوقف إعادة تحميل الصفحة الافتراضية
    
    // الحصول على نوع الحساب الذي اختاره المستخدم
    const role = document.querySelector('input[name="role"]:checked').value;
    
    if (role === 'trainer') {
        // إذا اختار "مدرب"
        alert("تم التسجيل كمدرب! سيتم توجيهك إلى لوحة التحكم.");
        window.location.href = 'dashboard-trainer.html';
    } else if (role === 'gym') {
        // إذا اختار "صالة رياضية"
        alert("تم التسجيل كصالة رياضية! سيتم توجيهك إلى لوحة تحكم الصالة.");
        window.location.href = 'dashboard-gym.html';
    }
}


// تشغيل وظيفة التبديل عند تحميل صفحة auth.html
document.addEventListener('DOMContentLoaded', () => {
    // التأكد من أننا في صفحة المصادقة
    if (document.body.innerHTML.includes('auth-container')) {
        // إذا لم يكن هناك تبويب نشط، نجعل الدخول هو النشط افتراضياً
        if (!document.querySelector('.tab-btn.active')) {
            switchTab('login'); 
        }
    }
});