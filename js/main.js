document.addEventListener('DOMContentLoaded', () => {
  // Mobile menu toggle
  const menuBtn = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });
  }

  // FAQ Accordion
  document.querySelectorAll('.faq-q').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      item.classList.toggle('open');
      const sign = btn.querySelector('.faq-sign');
      if (sign) sign.textContent = item.classList.contains('open') ? '−' : '+';
    });
  });

  // Live SIP Wealth Calculator
  const sipAmountEl = document.getElementById('sipAmount');
  const sipRateEl = document.getElementById('sipRate');
  const sipYearsEl = document.getElementById('sipYears');

  function formatINR(num) {
    return '₹' + Math.round(num).toLocaleString('en-IN');
  }

  function updateSIP() {
    if (!sipAmountEl || !sipRateEl || !sipYearsEl) return;
    const P = parseFloat(sipAmountEl.value);
    const annualRate = parseFloat(sipRateEl.value);
    const years = parseInt(sipYearsEl.value, 10);

    document.getElementById('sipAmountVal').textContent = formatINR(P) + '/mo';
    document.getElementById('sipRateVal').textContent = annualRate + '% p.a.';
    document.getElementById('sipYearsVal').textContent = years + ' yrs';

    const n = years * 12;
    const i = annualRate / 12 / 100;
    const fv = i > 0 ? P * ((Math.pow(1 + i, n) - 1) / i) * (1 + i) : P * n;
    const invested = P * n;
    const returns = fv - invested;

    document.getElementById('resInvested').textContent = formatINR(invested);
    document.getElementById('resReturns').textContent = formatINR(returns);
    document.getElementById('resTotal').textContent = formatINR(fv);
  }

  if (sipAmountEl) {
    [sipAmountEl, sipRateEl, sipYearsEl].forEach((el) =>
      el.addEventListener('input', updateSIP)
    );
    updateSIP();
  }

  // WhatsApp Quick Enquiry Form
  const enquiryForm = document.getElementById('enquiryForm');
  if (enquiryForm) {
    enquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('qName').value.trim();
      const phone = document.getElementById('qPhone').value.trim();
      const service = document.getElementById('qService').value;
      const notes = document.getElementById('qNotes').value.trim();

      const msg =
        `Hello Muthuvel Sir (MV Insurance),\n` +
        `Name: ${name}\n` +
        `Phone: ${phone}\n` +
        `Interested In: ${service}\n` +
        (notes ? `Details: ${notes}\n` : '') +
        `Please share plan options and guidance.`;

      const url = `https://wa.me/919443353295?text=${encodeURIComponent(msg)}`;
      window.open(url, '_blank', 'noopener');
    });
  }
});
