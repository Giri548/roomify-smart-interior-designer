/* ==========================================================================
   Roomify – Authentication & Form Validation (LocalStorage Demo Auth)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const loginForm = document.getElementById('loginForm');
  const registerForm = document.getElementById('registerForm');

  // If already logged in and visiting login/register, show notice or allow switch
  const params = new URLSearchParams(window.location.search);
  const redirectTarget = params.get('redirect');

  if (loginForm) {
    const emailInput = document.getElementById('loginEmail');
    const passInput = document.getElementById('loginPassword');
    const errorBox = document.getElementById('loginErrorBox');
    const togglePassBtn = document.getElementById('toggleLoginPass');

    if (togglePassBtn) {
      togglePassBtn.addEventListener('click', () => {
        const isPass = passInput.type === 'password';
        passInput.type = isPass ? 'text' : 'password';
        togglePassBtn.innerHTML = isPass ? '<i class="bi bi-eye-slash"></i>' : '<i class="bi bi-eye"></i>';
      });
    }

    // Demo quick login buttons
    document.querySelectorAll('[data-demo-login]').forEach(btn => {
      btn.addEventListener('click', () => {
        const role = btn.getAttribute('data-demo-login');
        if (role === 'admin') {
          emailInput.value = 'admin@roomify.design';
          passInput.value = 'Admin@123';
        } else {
          emailInput.value = 'claire@roomify.design';
          passInput.value = 'Claire@123';
        }
        loginForm.dispatchEvent(new Event('submit', { cancelable: true }));
      });
    });

    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      clearValidation(loginForm);
      if (errorBox) errorBox.classList.add('d-none');

      const email = emailInput.value.trim();
      const password = passInput.value;

      let valid = true;
      if (!isValidEmail(email)) {
        markInvalid(emailInput, 'Please enter a valid email address.');
        valid = false;
      } else {
        markValid(emailInput);
      }

      if (!password || password.length < 6) {
        markInvalid(passInput, 'Password must be at least 6 characters.');
        valid = false;
      } else {
        markValid(passInput);
      }

      if (!valid) return;

      const res = RoomifyStore.login(email, password);
      if (!res.ok) {
        if (errorBox) {
          errorBox.textContent = res.error;
          errorBox.classList.remove('d-none');
        }
        markInvalid(emailInput);
        markInvalid(passInput);
        return;
      }

      RoomifyApp.showToast(`Welcome back, ${res.user.name}!`, 'success');
      setTimeout(() => {
        if (redirectTarget) {
          window.location.href = redirectTarget;
        } else if (res.user.role === 'admin') {
          window.location.href = 'admin.html';
        } else {
          window.location.href = 'studio.html';
        }
      }, 600);
    });
  }

  if (registerForm) {
    const nameInput = document.getElementById('regName');
    const emailInput = document.getElementById('regEmail');
    const roleSelect = document.getElementById('regStyle');
    const passInput = document.getElementById('regPassword');
    const confirmInput = document.getElementById('regConfirmPassword');
    const termsCheck = document.getElementById('regTerms');
    const errorBox = document.getElementById('regErrorBox');

    registerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      clearValidation(registerForm);
      if (errorBox) errorBox.classList.add('d-none');

      const name = nameInput.value.trim();
      const email = emailInput.value.trim();
      const preferredStyle = roleSelect ? roleSelect.value : 'Modern';
      const password = passInput.value;
      const confirm = confirmInput.value;

      let valid = true;

      if (name.length < 2) {
        markInvalid(nameInput, 'Full name must be at least 2 characters.');
        valid = false;
      } else {
        markValid(nameInput);
      }

      if (!isValidEmail(email)) {
        markInvalid(emailInput, 'Please enter a valid email address.');
        valid = false;
      } else {
        markValid(emailInput);
      }

      if (password.length < 6) {
        markInvalid(passInput, 'Password must be at least 6 characters.');
        valid = false;
      } else {
        markValid(passInput);
      }

      if (confirm !== password || !confirm) {
        markInvalid(confirmInput, 'Passwords do not match.');
        valid = false;
      } else {
        markValid(confirmInput);
      }

      if (termsCheck && !termsCheck.checked) {
        termsCheck.classList.add('is-invalid');
        valid = false;
      } else if (termsCheck) {
        termsCheck.classList.remove('is-invalid');
      }

      if (!valid) return;

      const res = RoomifyStore.register({ name, email, password, preferredStyle });
      if (!res.ok) {
        if (errorBox) {
          errorBox.textContent = res.error;
          errorBox.classList.remove('d-none');
        }
        markInvalid(emailInput, res.error);
        return;
      }

      RoomifyApp.showToast(`Account created! Welcome to Roomify, ${res.user.name}.`, 'success');
      setTimeout(() => {
        window.location.href = redirectTarget || 'studio.html';
      }, 650);
    });
  }
});

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function markInvalid(input, msg) {
  input.classList.remove('is-valid');
  input.classList.add('is-invalid');
  const feedback = input.parentElement.querySelector('.invalid-feedback') ||
                   input.closest('.mb-3, .col-md-6')?.querySelector('.invalid-feedback');
  if (feedback && msg) feedback.textContent = msg;
}

function markValid(input) {
  input.classList.remove('is-invalid');
  input.classList.add('is-valid');
}

function clearValidation(form) {
  form.querySelectorAll('.is-invalid, .is-valid').forEach(el => {
    el.classList.remove('is-invalid', 'is-valid');
  });
}
