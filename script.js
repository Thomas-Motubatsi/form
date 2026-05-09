const openFormBtn = document.getElementById('openFormBtn');
const applicationSection = document.getElementById('applicationSection');
const applyForm = document.getElementById('applyForm');
const successMessage = document.getElementById('successMessage');

openFormBtn.addEventListener('click', () => {
  applicationSection.classList.remove('hidden');
  applicationSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

applyForm.addEventListener('submit', (event) => {
  event.preventDefault();
  successMessage.classList.remove('hidden');
  applyForm.reset();
  openFormBtn.textContent = 'Application Sent';
  openFormBtn.disabled = true;
  openFormBtn.style.opacity = '0.8';
});
