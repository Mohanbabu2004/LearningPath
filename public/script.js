const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "✕" : "☰";
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.textContent = "☰";
    });
  });
}

function toggleMenu() {
  if (menuToggle && navLinks) {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "✕" : "☰";
  }
}

async function checkBackend() {
  try {
    const response = await fetch("/api/status");
    const data = await response.json();
    document.body.dataset.backend = data.success ? "online" : "offline";
  } catch (error) {
    document.body.dataset.backend = "offline";
  }
}

checkBackend();


/* ===== LearningPath Shared Original vs Fake Email Validator ===== */
window.LPEmailValidator = (function () {
  const FAKE_DOMAINS = new Set([
    "example.com", "example.org", "example.net", "test.com", "fake.com", "fake.in",
    "dummy.com", "sample.com", "abc.com", "xyz.com", "invalid.com", "localhost",
    "mailinator.com", "tempmail.com", "10minutemail.com", "guerrillamail.com",
    "yopmail.com", "trashmail.com", "throwawaymail.com", "getnada.com", "sharklasers.com",
    "gamil.com", "gmial.com", "gnail.com", "yaho.com", "outlok.com"
  ]);
  const FAKE_LOCALS = new Set([
    "fake", "fakeuser", "test", "testuser", "dummy", "asdf", "qwerty", "1234", "12345", "123456", "none", "null", "noreply"
  ]);

  function checkLocal(rawEmail) {
    const email = String(rawEmail || "").trim().toLowerCase();
    if (!email) return { status: "empty", valid: false, message: "" };
    if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(email)) {
      return {
        status: "fake",
        valid: false,
        message: "Your email ID is fake. Please enter your original email ID."
      };
    }
    const [localPart, domain] = email.split("@");
    if (!localPart || !domain || FAKE_DOMAINS.has(domain) || FAKE_LOCALS.has(localPart) || /^(fake|dummy|test|asdf|qwerty|sample|noreply)\d*$/i.test(localPart) || /^(.)\1{4,}$/.test(localPart)) {
      return {
        status: "fake",
        valid: false,
        message: "Your email ID is fake. Please enter your original email ID."
      };
    }
    return { status: "valid", valid: true, message: "Original email ID verified." };
  }

  async function checkFull(rawEmail) {
    const localResult = checkLocal(rawEmail);
    if (!localResult.valid) return localResult;
    try {
      const res = await fetch("/api/auth/verify-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: String(rawEmail || "").trim().toLowerCase() })
      });
      const data = await res.json().catch(() => null);
      if (res.status === 400 && data && data.valid === false) {
        return {
          status: "fake",
          valid: false,
          message: data.message || "Your email ID is fake. Please enter your original email ID."
        };
      }
      if (res.ok && data && data.valid) {
        return { status: "valid", valid: true, message: data.message || "Original email ID verified." };
      }
    } catch (err) {
      // Static/offline fallback already passed checkLocal
    }
    return localResult;
  }

  return { checkLocal, checkFull };
})();

/* ===== LearningPath Create Account & Form Logic ===== */

function initSignup() {
  const form = document.getElementById("signupForm");

  // Show/hide password buttons
  document.querySelectorAll(".show-password").forEach(function (button) {
    button.addEventListener("click", function () {
      const input = document.getElementById(button.dataset.target);
      if (!input) return;

      const showing = input.type === "text";
      input.type = showing ? "password" : "text";
      button.setAttribute(
        "aria-label",
        showing ? "Show password" : "Hide password"
      );
    });
  });

  // Stop if this is a page without the signup form
  if (!form) return;

  const fullName = document.getElementById("fullName") || document.getElementById("name");
  const email = document.getElementById("email");
  const password = document.getElementById("password");
  const confirmPassword = document.getElementById("confirmPassword");
  const genderSelect = document.getElementById("gender");
  const genderDisplay = document.getElementById("genderDisplay");
  const genderCard = document.getElementById("genderCard");
  const message = document.getElementById("formMessage") || document.getElementById("message");

  const emailCard = document.getElementById("emailCard") || (email ? email.closest(".form-input-card") : null);
  const emailVerifyBadge = document.getElementById("emailVerifyBadge");
  const emailFakeNotice = document.getElementById("emailFakeNotice");
  let latestEmailValidation = { status: "empty", valid: false, message: "" };
  let emailVerifySeq = 0;

  function renderEmailValidationUI(result) {
    latestEmailValidation = result;
    if (emailCard) {
      emailCard.classList.remove("email-valid", "email-fake");
      if (result.status === "valid") emailCard.classList.add("email-valid");
      else if (result.status === "fake") emailCard.classList.add("email-fake");
    }
    if (emailVerifyBadge) {
      if (result.status === "valid") {
        emailVerifyBadge.textContent = "✔";
        emailVerifyBadge.className = "email-verify-badge is-valid";
        emailVerifyBadge.title = "Original email ID verified";
        emailVerifyBadge.style.display = "inline-flex";
      } else if (result.status === "fake") {
        emailVerifyBadge.textContent = "✖";
        emailVerifyBadge.className = "email-verify-badge is-fake";
        emailVerifyBadge.title = "Fake email ID";
        emailVerifyBadge.style.display = "inline-flex";
      } else {
        emailVerifyBadge.style.display = "none";
      }
    }
    if (emailFakeNotice) {
      if (result.status === "fake") {
        emailFakeNotice.textContent = "✖ Your email ID is fake. Please enter your original email ID.";
        emailFakeNotice.style.display = "block";
      } else {
        emailFakeNotice.style.display = "none";
      }
    }
  }

  if (email && window.LPEmailValidator) {
    email.addEventListener("input", function () {
      const val = email.value.trim();
      if (!val || (!val.includes("@") && val.length < 4)) {
        renderEmailValidationUI({ status: "empty", valid: false, message: "" });
        return;
      }
      renderEmailValidationUI(window.LPEmailValidator.checkLocal(val));
    });
    email.addEventListener("blur", async function () {
      const val = email.value.trim();
      if (!val) {
        renderEmailValidationUI({ status: "empty", valid: false, message: "" });
        return;
      }
      const seq = ++emailVerifySeq;
      const result = await window.LPEmailValidator.checkFull(val);
      if (seq === emailVerifySeq && email.value.trim() === val) {
        renderEmailValidationUI(result);
      }
    });
  }

  if (genderSelect && genderDisplay) {
    genderSelect.addEventListener("change", function () {
      const val = genderSelect.value;
      genderDisplay.textContent = val || "Select Option";
      genderDisplay.classList.toggle("is-placeholder", !val);
    });
    genderSelect.addEventListener("input", function () {
      const val = genderSelect.value;
      genderDisplay.textContent = val || "Select Option";
      genderDisplay.classList.toggle("is-placeholder", !val);
    });
  }

  if (genderCard && genderSelect && !document.getElementById("genderDropdown")) {
    genderCard.addEventListener("click", function (e) {
      if (e.target !== genderSelect) {
        if (typeof genderSelect.showPicker === "function") {
          try {
            genderSelect.showPicker();
          } catch (err) {}
        }
      }
    });
  }

  const rules = {
    length: document.getElementById("ruleLength"),
    number: document.getElementById("ruleNumber"),
    special: document.getElementById("ruleSpecial"),
    upper: document.getElementById("ruleUpper")
  };

  function checkPasswordRules(value) {
    const val = value || "";
    return {
      length: val.length === 8,
      number: /[0-9]/.test(val),
      special: /[^A-Za-z0-9\s]/.test(val),
      upper: /[A-Z]/.test(val)
    };
  }

  function updatePasswordRules() {
    if (!password) return true;
    const result = checkPasswordRules(password.value);

    Object.keys(result).forEach(function (key) {
      if (rules[key]) {
        rules[key].classList.toggle("valid", result[key]);
        rules[key].classList.toggle("invalid", !result[key]);
      }
    });

    return Object.values(result).every(Boolean);
  }

  if (password) {
    password.addEventListener("input", function () {
      if (password.value.length > 8) {
        password.value = password.value.slice(0, 8);
      }
      updatePasswordRules();
    });
    updatePasswordRules();
  }

  if (confirmPassword) {
    confirmPassword.addEventListener("input", function () {
      if (confirmPassword.value.length > 8) {
        confirmPassword.value = confirmPassword.value.slice(0, 8);
      }
      if (message && message.textContent && message.textContent.includes("match")) {
        message.textContent = "";
      }
    });
  }

  form.addEventListener("submit", async function (event) {
    event.preventDefault();
    if (message) {
      message.textContent = "";
      message.style.display = "block";
    }

    const nameVal = fullName ? fullName.value.trim() : "";
    const emailVal = email ? email.value.trim().toLowerCase() : "";
    const passVal = password ? password.value : "";
    const confirmVal = confirmPassword ? confirmPassword.value : "";

    if (nameVal.length < 2) {
      if (message) {
        message.style.color = "#ef4444";
        message.textContent = "Please enter your full name (at least 2 characters).";
      }
      if (fullName) fullName.focus();
      return;
    }

    const emailCheck = window.LPEmailValidator
      ? await window.LPEmailValidator.checkFull(emailVal)
      : { status: emailVal.includes("@") && emailVal.includes(".") ? "valid" : "fake", valid: emailVal.includes("@") && emailVal.includes("."), message: "Your email ID is fake. Please enter your original email ID." };
    renderEmailValidationUI(emailCheck);

    if (!emailCheck.valid) {
      if (message) {
        message.style.color = "#ef4444";
        message.textContent = "Your email ID is fake. Please enter your original email ID.";
      }
      if (email) email.focus();
      return;
    }

    if (!updatePasswordRules()) {
      if (message) {
        message.style.color = "#ef4444";
        message.textContent = "Password must be exactly 8 characters with a number, special character, and capital letter.";
      }
      if (password) password.focus();
      return;
    }

    if (passVal !== confirmVal) {
      if (message) {
        message.style.color = "#ef4444";
        message.textContent = "Passwords do not match. Please try again.";
      }
      if (confirmPassword) confirmPassword.focus();
      return;
    }

    const genderEl = document.getElementById("gender");
    const selectedGender = genderEl ? genderEl.value.trim() : "";

    if (!selectedGender) {
      if (message) {
        message.style.color = "#ef4444";
        message.textContent = "Please select your gender option.";
      }
      if (genderCard) genderCard.focus();
      return;
    }

    const userData = {
      id: "user_" + Date.now(),
      name: nameVal,
      email: emailVal,
      gender: selectedGender,
      password: passVal,
      role: ["rmohanbabu817@gmail.com", "mohan@example.com", "admin@learningpath.com"].includes(emailVal) ? "admin" : "student",
      accountCompleted: true,
      joinedDate: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
      quizScore: "0/100",
      status: "Active"
    };

    // Save or update user in localStorage (Purging dummy mock accounts)
    const dummyEmailsToPurge = ["ganesh@gmail.com", "ravi@example.com", "ananya@example.com", "test@example.com", "demo@example.com"];
    let localUsers = [];
    try {
      localUsers = JSON.parse(localStorage.getItem('learningPathRegisteredUsers') || '[]');
    } catch (e) {
      localUsers = [];
    }

    localUsers = localUsers.filter(u => {
      if (!u || !u.email) return false;
      const norm = (u.email || '').trim().toLowerCase();
      if (dummyEmailsToPurge.includes(norm)) return false;
      // allowed
      return true;
    });

    const normEmail = (userData.email || '').trim().toLowerCase();
    const existingIndex = localUsers.findIndex(u => (u.email || '').trim().toLowerCase() === normEmail);
    if (existingIndex >= 0) {
      localUsers[existingIndex] = { ...localUsers[existingIndex], ...userData };
    } else {
      localUsers.push(userData);
    }

    localStorage.setItem('learningPathRegisteredUsers', JSON.stringify(localUsers));
    localStorage.setItem('lastCreatedUser', JSON.stringify({ name: userData.name, email: userData.email, gender: userData.gender }));
    localStorage.setItem('learningUser', JSON.stringify({
      id: userData.id,
      name: userData.name,
      email: userData.email,
      gender: userData.gender,
      role: userData.role,
      coursesCount: 0,
      completedCount: 0,
      quizScore: "0/100",
      learningProgress: "0%"
    }));
    localStorage.setItem('accountCompleted', 'true');
    if (userData.role === 'admin') {
      localStorage.setItem('ownerAccessGranted', 'true');
    } else {
      localStorage.removeItem('ownerAccessGranted');
    }

    // Send to backend API
    try {
      fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData)
      })
        .then(r => r.json())
        .then(data => {
          if (data && data.token) {
            try { localStorage.setItem('token', data.token); } catch (e) {}
          }
        })
        .catch(err => console.warn('Backend register non-blocking:', err));
    } catch (err) {
      console.warn('Backend API error:', err);
    }

    if (message) {
      message.style.color = "#10b981";
      message.textContent = "Account created successfully! Redirecting...";
    }

    // Determine target redirect path based on current folder
    const targetUrl = window.location.pathname.includes('/pages/auth/')
      ? 'account-created.html'
      : (window.location.pathname.includes('/pages/') ? '../account-success.html' : 'account-success.html');

    setTimeout(() => {
      window.location.href = targetUrl;
    }, 400);
  });
  const bottomBackBtn = document.getElementById("bottomBackBtn");
  if (bottomBackBtn) {
    bottomBackBtn.addEventListener("click", function () {
      if (window.history.length > 1 && document.referrer) {
        window.history.back();
      } else {
        const homeUrl = window.location.pathname.includes('/pages/') ? '../index.html' : 'index.html';
        window.location.href = homeUrl;
      }
    });
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initSignup);
} else {
  initSignup();
}