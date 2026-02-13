// 1. تهيئة مكتبة الأنميشن AOS
AOS.init({
    duration: 1000,
    once: true,
    offset: 100
});

// 2. إدارة شاشة التحميل (Loader)
window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    setTimeout(() => {
        loader.style.opacity = '0';
        loader.style.visibility = 'hidden';
        document.body.classList.remove('loading');
    }, 1800); // وقت التحميل 1.8 ثانية
});

// 3. القائمة الجانبية للموبايل
const toggleBtn = document.getElementById('toggleBtn');
const navMenu = document.getElementById('navMenu');

toggleBtn.onclick = () => {
    navMenu.classList.toggle('active');
    const icon = toggleBtn.querySelector('i');
    // تغيير الأيقونة بين المنيو والـ X
    if (navMenu.classList.contains('active')) {
        icon.classList.replace('bx-grid-alt', 'bx-x');
    } else {
        icon.classList.replace('bx-x', 'bx-grid-alt');
    }
}

// 4. إغلاق القائمة عند الضغط على أي رابط
document.querySelectorAll('.nav-item').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        toggleBtn.querySelector('i').classList.replace('bx-x', 'bx-grid-alt');
    });
});

// 5. تغيير ستايل الناف بار عند السكرول
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.padding = '10px 0';
        navbar.style.background = 'rgba(0, 0, 0, 0.95)';
    } else {
        navbar.style.padding = '15px 0';
        navbar.style.background = 'rgba(5, 5, 5, 0.85)';
    }
});