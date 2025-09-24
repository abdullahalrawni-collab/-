// ===== ملف script.js الأساسي =====

// 1. دالة لعرض إشعارات الموقع
function showToast(message, type = 'success') {
    // إنشاء عنصر Toast
    const toast = document.createElement('div');
    toast.className = toast ${type};
    toast.innerHTML = `
        <div class="toast-content">
            <span>${message}</span>
            <button onclick="this.parentElement.parentElement.remove()">&times;</button>
        </div>
    `;
    
    // إضافة الـ Toast إلى الصفحة
    document.body.appendChild(toast);
    
    // إزالة الإشعار تلقائياً بعد 3 ثواني
    setTimeout(() => {
        if (toast.parentElement) {
            toast.remove();
        }
    }, 3000);
}

// 2. دالة لتحريك العدادات (للصفحة الرئيسية)
function animateCounters() {
    const counters = document.querySelectorAll('.counter');
    counters.forEach(counter => {
        const target = +counter.getAttribute('data-target');
        let count = 0;
        const increment = target / 50;
        
        const updateCounter = () => {
            if (count < target) {
                count += increment;
                counter.textContent = Math.ceil(count);
                setTimeout(updateCounter, 30);
            } else {
                counter.textContent = target;
            }
        };
        
        updateCounter();
    });
}

// 3. التحقق من صحة نموذج الاتصال (لصفحة اتصل بنا)
function setupContactForm() {
    const form = document.getElementById('contactForm');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;
            
            // تحقق بسيط من البيانات
            if (name.length < 3) {
                showToast('الاسم يجب أن يكون至少 3 أحرف', 'error');
                return;
            }
            
            if (!email.includes('@')) {
                showToast('يرجى إدخال بريد إلكتروني صحيح', 'error');
                return;
            }
            
            if (message.length < 10) {
                showToast('الرسالة يجب أن تكون至少 10 أحرف', 'error');
                return;
            }
            
            // إذا كانت البيانات صحيحة
            showToast('شكراً لك! تم استلام رسالتك.', 'success');
            form.reset();
        });
    }
}

// 4. التحقق من صحة نموذج تسجيل الدخول
function setupLoginForm() {
    const form = document.getElementById('loginForm');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            
            // تحقق بسيط من البيانات
            if (!email.includes('@')) {
                showToast('يرجى إدخال بريد إلكتروني صحيح', 'error');
                return;
            }
            
            if (password.length < 6) {
                showToast('كلمة المرور يجب أن تكون至少 6 أحرف', 'error');
                return;
            }
            
            // محاكاة عملية تسجيل الدخول
            showToast('جاري تسجيل الدخول...', 'info');
            
            // توجيه المستخدم بعد نجاح التسجيل (محاكاة)
            setTimeout(() => {
                showToast('تم تسجيل الدخول بنجاح!', 'success');
                window.location.href = 'index.html';
            }, 1500);
        });
    }
}

// 5. تهيئة معرض الصور
function setupGallery() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    if (galleryItems.length > 0) {
        galleryItems.forEach(item => {
            item.addEventListener('click', function() {
                const imgSrc = this.querySelector('img').src;
                showToast(تم عرض الصورة: ${imgSrc.split('/').pop()}, 'info');
            });
        });
    }
}

// 6. تهيئة جميع المكونات عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    // تهيئة العدادات إذا كانت موجودة
    if (document.querySelector('.counter')) {
        animateCounters();
    }
    
    // تهيئة نماذج الاتصال
    setupContactForm();
    setupLoginForm();
    
    // تهيئة معرض الصور
    setupGallery();
    
    // عرض رسالة ترحيب عند تحميل الصفحة
    showToast('مرحباً بكم في مدرسة التقنية!', 'success');
});

// 7. دالة بسيطة للتحقق من صحة البريد الإلكتروني
function isValidEmail(email) {
    return email.includes('@') && email.includes('.');
}