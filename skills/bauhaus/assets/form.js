const form = document.querySelector('form');
const {person, org} = form.elements;
const badge = document.querySelector('.badge');
for (const field of [person, org]) field.placeholder = '例如 ' + field.dataset.example;
let submitted = false;

// Fit the actual glyphs to the printable space, including mixed scripts.
function fit(target, text, sizes, height) {
  target.classList.remove('too-long');
  target.textContent = text;
  target.style.overflowWrap = /\s/.test(text) ? 'normal' : 'anywhere';
  for (const size of sizes) {
    target.style.fontSize = size + 'cqi';
    if (target.scrollWidth <= target.clientWidth && target.offsetHeight <= badge.clientWidth * height) return true;
  }
  target.classList.add('too-long');
  return false;
}

function report(field, message) {
  const error = document.getElementById(field.id + '-error');
  field.setAttribute('aria-invalid', String(Boolean(message)));
  if (error.textContent !== message) error.textContent = message;
  error.hidden = !message;
}

function preview() {
  const name = person.value.trim();
  const company = org.value.trim();
  const sample = !name && !company;
  document.querySelector('figcaption b').textContent = sample ? '示例预览' : '实时预览';
  const fitsName = fit(badge.querySelector('.details b'), sample ? person.dataset.example : name, [14, 12, 10.8, 9, 8, 6], .275);
  const fitsOrg = fit(badge.querySelector('.details span'), sample ? org.dataset.example : company, [5, 4], .14);
  report(person, submitted && !name ? '请输入姓名.' : fitsName ? '' : '姓名超出胸牌范围, 请使用简称.');
  report(org, fitsOrg ? '' : '机构名称超出胸牌范围, 请使用简称.');

  const radio = form.querySelector(':checked');
  badge.querySelectorAll('.graphic g').forEach(group => group.toggleAttribute('hidden', group.id !== radio.value));
  badge.querySelector('.identity b').textContent = radio.labels[0].textContent;
  badge.querySelector('.identity span').textContent = radio.value.toUpperCase();
}

form.addEventListener('input', preview);
form.addEventListener('submit', event => {
  event.preventDefault();
  submitted = true;
  preview();
  const firstError = form.querySelector('[aria-invalid="true"]');
  if (firstError) firstError.focus();
  else window.print();
});
preview();
form.querySelector('button').disabled = false;
