document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('loginForm');
  if (form) form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    document.getElementById('authStatus').textContent = 'Demo sign in complete. Opening your portfolio…';
    window.setTimeout(() => { window.location.href = 'dashboard.html'; }, 650);
  });
  const status = document.getElementById('authStatus');
  document.getElementById('googleButton')?.addEventListener('click', () => {
    status.textContent = 'Connect an authentication provider to enable Google sign in.';
  });
  document.getElementById('signupLink')?.addEventListener('click', event => {
    event.preventDefault();
    status.textContent = 'Account registration is ready to connect to your authentication provider.';
  });
});
