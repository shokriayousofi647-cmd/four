
// فیلتر نمونه‌کارها
document.addEventListener('DOMContentLoaded', function() {
 const filterButtons = document.querySelectorAll('.portfolio-filter .btn');
 const portfolioItems = document.querySelectorAll('.portfolio-item');
 
 // فعال‌سازی فیلتر
 filterButtons.forEach(button => {
 button.addEventListener('click', function() {
 // حذف کلاس active از همه دکمه‌ها
 filterButtons.forEach(btn => btn.classList.remove('active'));
 
 // اضافه کردن کلاس active به دکمه کلیک شده
 this.classList.add('active');
 
 const filterValue = this.getAttribute('data-filter');
 
 // فیلتر کردن آیتم‌ها
 portfolioItems.forEach(item => {
 if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
 item.style.display = 'block';
 item.style.animation = 'fadeInUp 0.6s ease-out';
 } else {
 item.style.display = 'none';
 }
 });
 });
 });
 
 // انیمیشن اسکرول
 const observerOptions = {
 threshold: 0.1,
 rootMargin: '0px 0px -50px 0px'
 };
 
 const observer = new IntersectionObserver(function(entries) {
 entries.forEach(entry => {
 if (entry.isIntersecting) {
 entry.target.style.opacity = '1';
 entry.target.style.transform = 'translateY(0)';
 }
 });
 }, observerOptions);
 
 // مشاهده آیتم‌ها برای انیمیشن
 portfolioItems.forEach(item => {
 item.style.opacity = '0';
 item.style.transform = 'translateY(30px)';
 item.style.transition = 'all 0.6s ease-out';
 observer.observe(item);
 });
});