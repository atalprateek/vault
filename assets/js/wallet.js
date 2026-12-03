document.querySelectorAll('[data-wallet]').forEach(button => {
  button.addEventListener('click', () => {
    const provider = button.dataset.wallet;
    document.getElementById('walletMessage').textContent = `${provider} integration is not configured in this demo.`;
  });
});
