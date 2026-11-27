/* ChaatMap authentication client: communicates with the Flask API. */
(() => {
  const $ = id => document.getElementById(id);
  const toast = message => {
    const node = $('toastNotification');
    if ($('toastMessage')) $('toastMessage').textContent = message;
    if (node) { node.classList.add('show'); setTimeout(() => node.classList.remove('show'), 3200); }
    else window.alert(message);
  };
  const switchTab = mode => {
    const signIn = mode === 'signin';
    $('signInPane')?.classList.toggle('active', signIn);
    $('signUpPane')?.classList.toggle('active', !signIn);
    $('tabSignIn')?.classList.toggle('active', signIn);
    $('tabSignUp')?.classList.toggle('active', !signIn);
    $('tabSignIn')?.setAttribute('aria-selected', String(signIn));
    $('tabSignUp')?.setAttribute('aria-selected', String(!signIn));
  };
  $('tabSignIn')?.addEventListener('click', () => switchTab('signin'));
  $('tabSignUp')?.addEventListener('click', () => switchTab('signup'));
  $('linkToSignUp')?.addEventListener('click', () => switchTab('signup'));
  $('linkToSignIn')?.addEventListener('click', () => switchTab('signin'));
  document.querySelectorAll('[data-target]').forEach(button => button.addEventListener('click', () => {
    const input = $(button.dataset.target); if (input) input.type = input.type === 'password' ? 'text' : 'password';
  }));
  $('signInForm')?.addEventListener('submit', async event => {
    event.preventDefault();
    const email = $('loginEmail').value.trim(); const password = $('loginPassword').value;
    if (!email || !password) return toast('Enter your email and password.');
    try {
      const response = await fetch('/api/login', {method:'POST',headers:{'Content-Type':'application/json'},credentials:'same-origin',body:JSON.stringify({email,password})});
      const data = await response.json();
      if (!response.ok) return toast(data.error || 'Sign in failed.');
      toast(`Welcome back, ${data.user.name}!`);
      setTimeout(() => { window.location.href = 'index.html'; }, 700);
    } catch { toast('Cannot connect to ChaatMap server. Start app.py first.'); }
  });
  $('signUpForm')?.addEventListener('submit', async event => {
    event.preventDefault();
    const name=$('regName').value.trim(), email=$('regEmail').value.trim();
    const password=$('regPassword').value, confirm=$('regConfirmPassword').value;
    const area=$('regArea').value, role=document.querySelector('input[name="accountRole"]:checked')?.value || 'foodie';
    if (name.length < 2) return toast('Enter your full name.');
    if (password.length < 10 || !/[A-Za-z]/.test(password) || !/\d/.test(password)) return toast('Use at least 10 characters with a letter and number.');
    if (password !== confirm) return toast('Passwords do not match.');
    if (!$('regTerms').checked) return toast('Please accept the community guidelines.');
    try {
      const response=await fetch('/api/register',{method:'POST',headers:{'Content-Type':'application/json'},credentials:'same-origin',body:JSON.stringify({name,email,password,area,role})});
      const data=await response.json();
      if (!response.ok) return toast(data.error || 'Registration failed.');
      toast('Account created successfully!');
      setTimeout(() => { window.location.href='index.html'; },700);
    } catch { toast('Cannot connect to ChaatMap server. Start app.py first.'); }
  });
  $('btnForgotPassword')?.addEventListener('click', () => toast('Password reset requires an email service. Contact the project administrator for this demo.'));
  $('btnGoogleLogin')?.addEventListener('click', () => toast('Google sign-in is not configured in this student demo.'));
  $('btnGoogleRegister')?.addEventListener('click', () => toast('Google sign-in is not configured in this student demo.'));
  $('btnOtpLogin')?.addEventListener('click', () => toast('OTP sign-in requires an SMS provider and is not configured.'));
  $('btnDemoFill')?.addEventListener('click', () => { $('loginEmail').value='demo@example.com'; $('loginPassword').value='DemoPass1234'; toast('Demo fields filled. Create this account first if it does not exist.'); });
})();
