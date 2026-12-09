// ======================================================
// إعدادات اسم الشركة — عدّل القيمة هنا فقط لتتحدث في كل الموقع
// ======================================================
const COMPANY_NAME_AR = "وايز بيلارز بارتنرز";
const COMPANY_NAME_EN = "Wise Pillars Partners";

function applyCompanyNames() {
  const formatTemplate = (template) =>
    template
      .replace(/\{ar\}/g, COMPANY_NAME_AR)
      .replace(/\{en\}/g, COMPANY_NAME_EN);

  document.querySelectorAll('[data-company="ar"]').forEach((el) => {
    el.textContent = COMPANY_NAME_AR;
  });

  document.querySelectorAll('[data-company="en"]').forEach((el) => {
    el.textContent = COMPANY_NAME_EN;
  });

  document.querySelectorAll('[data-company-template]').forEach((el) => {
    const template = el.getAttribute('data-company-template');
    const formatted = formatTemplate(template);
    const attr = el.getAttribute('data-company-attr');

    if (attr) {
      el.setAttribute(attr, formatted);
    } else {
      el.textContent = formatted;
    }
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', applyCompanyNames);
} else {
  applyCompanyNames();
}
