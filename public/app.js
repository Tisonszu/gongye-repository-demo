const form = document.querySelector('#quote');
let revision = 0;
async function quote(event) {
  event?.preventDefault();
  if (!form.reportValidity()) return;
  const current = ++revision;
  const params = new URLSearchParams(new FormData(form));
  document.querySelector('#error').textContent = '';
  try {
    const response = await fetch('/api/quote?' + params);
    const data = await response.json();
    if (current !== revision) return;
    if (!response.ok) throw new Error(data.error);
    for (const key of ['subtotal', 'discount', 'total']) document.querySelector('#' + key).textContent = (key === 'discount' ? '−' : '') + '¥' + data[key].toFixed(2);
  } catch (error) {
    if (current !== revision) return;
    document.querySelector('#error').textContent = error.message;
    for (const key of ['subtotal', 'discount', 'total']) document.querySelector('#' + key).textContent = '—';
  }
}
form.addEventListener('submit', quote);
quote();
