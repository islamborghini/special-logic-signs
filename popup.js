// Pop out to new window functionality
document.getElementById('popout')?.addEventListener('click', () => {
  const width = 320;
  const height = 450;
  const left = window.screen.width - width - 20;
  const top = 100;
  
  window.open(
    chrome.runtime.getURL('popup.html'),
    'specialSigns',
    `width=${width},height=${height},left=${left},top=${top}`
  );
  
  window.close();
});

document.querySelectorAll('.symbol-btn').forEach(button => {
  button.addEventListener('click', async () => {
    const symbol = button.dataset.symbol;
    
    try {
      await navigator.clipboard.writeText(symbol);
      showFeedback(`Copied: ${symbol}`);
    } catch (err) {
      showFeedback('Failed to copy');
    }
  });
});

function showFeedback(message) {
  const feedback = document.getElementById('feedback');
  feedback.textContent = message;
  feedback.classList.add('show');
  
  setTimeout(() => {
    feedback.classList.remove('show');
  }, 1000);
}
