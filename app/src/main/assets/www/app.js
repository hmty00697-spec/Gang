const $ = (id) => document.getElementById(id);
const state = { coins: Number(localStorage.getItem('kg_coins') || 0), level: Number(localStorage.getItem('kg_level') || 1) };
$('coins').textContent = state.coins;
$('levelNo').textContent = state.level;

$('startBtn').addEventListener('click', () => {
  $('welcome').classList.add('hidden');
  $('app').classList.remove('hidden');
});
document.querySelectorAll('.menu-card').forEach(button => {
  button.addEventListener('click', () => openPage(button.dataset.page));
});
$('homeBtn').addEventListener('click', () => $('page').classList.add('hidden'));
$('settingsBtn').addEventListener('click', () => openPage('settings'));

const pages = {
  levels: ['مراحل بازی', '<div class="info">فعلاً مرحله نمونه آماده می‌شود. در نسخه بعدی جدول کلمات و چرخ حروف اضافه خواهد شد.</div>'],
  daily: ['بازی روزانه', '<div class="info">هر روز یک چالش تازه در این بخش قرار می‌گیرد.</div>'],
  master: ['استاد کلمه', '<div class="info">مرحله‌های ویژه و دشوار اینجا نمایش داده می‌شوند.</div>'],
  free: ['سکه رایگان', '<div class="info">ماموریت دعوت دوستان، ثبت ایمیل و تماشای تبلیغ پس از اتصال امن به سرور فعال می‌شوند.</div>'],
  shop: ['دکان', '<div class="info">راهنمایی‌ها و ظاهرهای بازی در این بخش قرار می‌گیرند. قیمت‌ها از پنل سازنده دریافت خواهند شد.</div>'],
  stats: ['آمار من', `<div class="info">مرحله فعلی: ${state.level}<br>موجودی سکه: ${state.coins}</div>`],
  settings: ['تنظیمات', '<div class="info">موسیقی و صدای بازی در نسخه بعدی اضافه می‌شوند.</div>']
};
function openPage(key) {
  const page = pages[key] || ['بخش بازی', '<div class="info">این بخش هنوز آماده نشده است.</div>'];
  $('pageTitle').textContent = page[0];
  $('pageContent').innerHTML = page[1];
  $('page').classList.remove('hidden');
  $('page').scrollIntoView({behavior:'smooth', block:'start'});
}
