document.addEventListener("DOMContentLoaded", () => {

  // 1. NDRYSHIMI I TEMËS (LIGHT / DARK) ME LOCALSTORAGE
  const THEME_KEY = "siteTheme";
  const applyTheme = (theme) => {
    let styleTag = document.getElementById("dynamic-theme-styles");
    if (!styleTag) {
      styleTag = document.createElement("style");
      styleTag.id = "dynamic-theme-styles";
      document.head.appendChild(styleTag);
    }

    if (theme === "light") {
      document.body.classList.add("light-theme");
      styleTag.textContent = `
        body.light-theme { background: #f8fafc !important; color: #0f172a !important; }
        body.light-theme nav { background: rgba(248, 250, 252, 0.9) !important; border-bottom: 1px solid #cbd5e1 !important; }
        body.light-theme .logo a, body.light-theme .nav-links a { color: #1e293b !important; }
        body.light-theme .nav-links a:hover { color: #0d9488 !important; }
        body.light-theme h1, body.light-theme h3, body.light-theme .quiz-section h1, body.light-theme .question h3 { color: #0f172a !important; }
        body.light-theme p, body.light-theme .intro, body.light-theme .card p, body.light-theme .card ul, body.light-theme .text1 p, body.light-theme .content p, body.light-theme .course p { color: #334155 !important; }
        body.light-theme .card, body.light-theme .forms, body.light-theme .quiz-card, body.light-theme .quiz-info, body.light-theme .course, body.light-theme .box1, body.light-theme .box2, body.light-theme .box3 {
          background: #ffffff !important; border: 1px solid #cbd5e1 !important; box-shadow: 0 4px 12px rgba(15, 23, 42, 0.06);
        }
        body.light-theme input, body.light-theme textarea, body.light-theme .question label {
          background: #f1f5f9 !important; color: #0f172a !important; border: 1px solid #cbd5e1 !important;
        }
        body.light-theme .question label:hover { background: #e2e8f0 !important; }
        body.light-theme .code { background: #e2e8f0 !important; color: #0f766e !important; }
        body.light-theme .btn2, body.light-theme .btn2 a { color: #0f172a !important; border-color: #94a3b8 !important; }
      `;
    } else {
      document.body.classList.remove("light-theme");
      styleTag.textContent = "";
    }
  };

  const nav = document.querySelector("nav");
  if (nav) {
    const themeBtn = document.createElement("button");
    themeBtn.id = "theme-toggle";
    Object.assign(themeBtn.style, {
      background: "transparent",
      border: "1px solid #2dd4bf",
      color: "#2dd4bf",
      borderRadius: "10px",
      padding: "8px 12px",
      cursor: "pointer",
      fontSize: "14px",
      fontWeight: "600",
      marginLeft: "10px",
    });

    const savedTheme = localStorage.getItem(THEME_KEY) || "dark";
    applyTheme(savedTheme);
    themeBtn.textContent = savedTheme === "light" ? "🌙 Dark" : "☀️ Light";

    themeBtn.addEventListener("click", () => {
      const nextTheme = document.body.classList.contains("light-theme") ? "dark" : "light";
      localStorage.setItem(THEME_KEY, nextTheme);
      applyTheme(nextTheme);
      themeBtn.textContent = nextTheme === "light" ? "🌙 Dark" : "☀️ Light";
    });

    const navBtn = nav.querySelector(".nav-btn");
    if (navBtn) {
      nav.insertBefore(themeBtn, navBtn);
    } else {
      nav.appendChild(themeBtn);
    }
  }


  // 2. NAVIGIMI ME BUTONAT "Start Learning" & "Get Started"

  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      window.location.href = "courses.html";
    });
  });

  const homeStartBtn = document.querySelector("section.text .btn1");
  if (homeStartBtn) {
    homeStartBtn.addEventListener("click", () => {
      window.location.href = "html-basics.html";
    });
  }


  // 3. SHIRITI I PROGRESIT TË LEXIMIT (në faqet e mësimeve me .container)
  
  const container = document.querySelector(".container");
  if (container) {
    const progressBar = document.createElement("div");
    Object.assign(progressBar.style, {
      position: "fixed",
      top: "80px",
      left: "0",
      height: "4px",
      width: "0%",
      background: "#2dd4bf",
      zIndex: "999",
      transition: "width 0.1s linear",
    });
    document.body.appendChild(progressBar);

    const updateProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const pct = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 100;
      progressBar.style.width = `${Math.min(100, Math.max(0, pct))}%`;
    };

    window.addEventListener("scroll", updateProgress);
    updateProgress();
  }


  // 4. VALIDIM NË KOHË REALE NË contact.html & forms.html

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const attachRealtimeFeedback = (input, validator, errorMsg) => {
    if (!input) return;
    const msgEl = document.createElement("small");
    msgEl.style.display = "block";
    msgEl.style.fontSize = "12px";
    msgEl.style.marginTop = "-8px";
    msgEl.style.marginBottom = "4px";
    input.insertAdjacentElement("afterend", msgEl);

    input.addEventListener("input", () => {
      const val = input.value.trim();
      if (val === "") {
        msgEl.textContent = "";
        input.style.outline = "none";
      } else if (validator(val)) {
        msgEl.style.color = "#2dd4bf";
        msgEl.textContent = "✓ E saktë";
        input.style.outline = "1px solid #2dd4bf";
      } else {
        msgEl.style.color = "#f87171";
        msgEl.textContent = errorMsg;
        input.style.outline = "1px solid #f87171";
      }
    });
  };

  // --- contact.html ---
  const contactForm = document.querySelector("section.text form");
  if (contactForm) {
    const nameInput = contactForm.querySelector('input[type="text"]');
    const emailInput = contactForm.querySelector('input[type="email"]');
    const messageArea = contactForm.querySelector("textarea");

    attachRealtimeFeedback(nameInput, (v) => v.length >= 2, "Të paktën 2 shkronja.");
    attachRealtimeFeedback(emailInput, (v) => emailRegex.test(v), "Shkruaj një email të vlefshëm.");

    const counter = document.createElement("small");
    counter.style.color = "#94a3b8";
    counter.style.fontSize = "12px";
    counter.textContent = "0 / 300 karaktere";
    if (messageArea) {
      messageArea.maxLength = 300;
      messageArea.insertAdjacentElement("afterend", counter);
      messageArea.addEventListener("input", () => {
        const len = messageArea.value.length;
        counter.textContent = `${len} / 300 karaktere`;
        counter.style.color = len >= 5 ? "#2dd4bf" : "#94a3b8";
      });
    }

    const statusMsg = document.createElement("p");
    statusMsg.style.fontSize = "14px";
    statusMsg.style.marginTop = "4px";
    contactForm.appendChild(statusMsg);

    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = nameInput ? nameInput.value.trim() : "";
      const email = emailInput ? emailInput.value.trim() : "";
      const msg = messageArea ? messageArea.value.trim() : "";

      if (name.length < 2) {
        statusMsg.style.color = "#f87171";
        statusMsg.textContent = "Plotëso emrin (të paktën 2 shkronja).";
        return;
      }
      if (!emailRegex.test(email)) {
        statusMsg.style.color = "#f87171";
        statusMsg.textContent = "Shkruaj një adresë email-i të vlefshme.";
        return;
      }
      if (msg.length < 5) {
        statusMsg.style.color = "#f87171";
        statusMsg.textContent = "Mesazhi duhet të ketë të paktën 5 karaktere.";
        return;
      }

      statusMsg.style.color = "#2dd4bf";
      statusMsg.textContent = `Faleminderit, ${name}! Mesazhi u dërgua me sukses (pa rifreskuar faqen).`;
      contactForm.reset();
      counter.textContent = "0 / 300 karaktere";
      [nameInput, emailInput].forEach((el) => {
        if (el) el.style.outline = "none";
      });
      contactForm.querySelectorAll("small").forEach((s) => {
        if (s !== counter) s.textContent = "";
      });
    });
  }

  // --- forms.html ---
  const lessonForm = document.querySelector(".container form");
  if (lessonForm) {
    const nameInp = lessonForm.querySelector('input[type="text"]');
    const emailInp = lessonForm.querySelector('input[type="email"]');
    const passInp = lessonForm.querySelector('input[type="password"]');

    attachRealtimeFeedback(nameInp, (v) => v.length >= 2, "Emri duhet të ketë të paktën 2 shkronja.");
    attachRealtimeFeedback(emailInp, (v) => emailRegex.test(v), "Formati i email-it nuk është i saktë.");
    attachRealtimeFeedback(passInp, (v) => v.length >= 6, "Fjalëkalimi duhet të ketë të paktën 6 karaktere.");

    const formFeedback = document.createElement("p");
    formFeedback.style.marginTop = "12px";
    formFeedback.style.fontSize = "14px";
    lessonForm.appendChild(formFeedback);

    lessonForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const nameVal = nameInp ? nameInp.value.trim() : "";
      const emailVal = emailInp ? emailInp.value.trim() : "";
      const passVal = passInp ? passInp.value.trim() : "";

      if (nameVal.length < 2 || !emailRegex.test(emailVal) || passVal.length < 6) {
        formFeedback.style.color = "#f87171";
        formFeedback.textContent = "Kontrollo fushat: emër (2+), email i vlefshëm dhe fjalëkalim (6+).";
        return;
      }

      formFeedback.style.color = "#2dd4bf";
      formFeedback.textContent = `Forma u testua me sukses për ${nameVal}!`;
      lessonForm.reset();
      [nameInp, emailInp, passInp].forEach((el) => {
        if (el) el.style.outline = "none";
      });
      lessonForm.querySelectorAll("small").forEach((s) => {
        s.textContent = "";
      });
    });
  }


  // 5. KUIZI INTERAKTIV NË test.html (20 pyetje + feedback + localStorage)

  const quizCard = document.querySelector(".quiz-card");
  const submitQuizBtn = document.querySelector(".submit-btn");

  if (quizCard && submitQuizBtn) {
    const answerKey = {
      q1: { index: 1, label: "<h1>", reason: "<h1> është titulli kryesor dhe më i madh në HTML." },
      q2: { index: 3, label: "<p>", reason: "Tagu <p> përdoret për paragrafë teksti." },
      q3: { index: 2, label: "<a>", reason: "Tagu <a> (anchor) krijon lidhje (hyperlinks)." },
      q4: { index: 2, label: "href", reason: "Atributi href tregon destinacionin ku të çon lidhja." },
      q5: { index: 0, label: "<img>", reason: "Tagu <img> shfaq imazhe në faqe." },
      q6: { index: 0, label: "Provides alternative text for an image", reason: "Atributi alt jep tekst përshkrues nëse imazhi nuk ngarkohet." },
      q7: { index: 3, label: "<input>", reason: "<input> është element bazë për marrjen e të dhënave në forma." },
      q8: { index: 0, label: "email", reason: 'type="email" përdoret për adresa email-i.' },
      q9: { index: 2, label: "Cascading Style Sheets", reason: "CSS është shkurtim i Cascading Style Sheets." },
      q10: { index: 1, label: "color", reason: "Vetia color ndryshon ngjyrën e tekstit." },
      q11: { index: 0, label: "background-color", reason: "background-color ndryshon ngjyrën e sfondit." },
      q12: { index: 1, label: ".", reason: "Pika (.) përdoret për selektorët e klasave në CSS." },
      q13: { index: 1, label: "<article>", reason: "<article> përfaqëson përmbajtje të pavarur dhe të plotë më vete." },
      q14: { index: 2, label: "#header", reason: "Shenja # përdoret në CSS për të përzgjedhur një element sipas ID-së." },
      q15: { index: 1, label: "padding", reason: "padding krijon hapësirë të brendshme mes përmbajtjes dhe kufirit (border)." },
      q16: { index: 2, label: "Creates a flexible layout for arranging elements", reason: "display: flex aktivizon Flexbox për rreshtim dhe shpërndarje fleksibile të elementeve." },
      q17: { index: 3, label: "fixed", reason: "position: fixed e pozicionon elementin në raport me dritaren e shfletuesit (viewport)." },
      q18: { index: 1, label: ":hover", reason: "Pseudo-klasa :hover aplikohet kur kursori i miut kalon mbi element." },
      q19: { index: 2, label: "required", reason: "Atributi required e bën fushën të detyrueshme para dërgimit të formës." },
      q20: { index: 0, label: "grid-template-columns", reason: "grid-template-columns përcakton numrin dhe gjerësinë e kolonave në CSS Grid." },
    };

    const HIGH_SCORE_KEY = "htmlCssQuizHighScore";
    const totalQuestions = Object.keys(answerKey).length;
    const savedHigh = Math.min(totalQuestions, Number(localStorage.getItem(HIGH_SCORE_KEY) || 0));

    const summaryBox = document.createElement("div");
    summaryBox.className = "quiz-info";
    summaryBox.innerHTML = `
      <h2>Rezultati i Kuizit</h2>
      <p id="currentScoreText">Përgjigju të 20 pyetjeve dhe kliko "Submit Quiz" për të parë rezultatin.</p>
      <p id="highScoreText">Rekordi më i lartë (High Score): <strong>${savedHigh} / ${totalQuestions}</strong></p>
    `;
    quizCard.insertAdjacentElement("afterend", summaryBox);

    submitQuizBtn.addEventListener("click", (e) => {
      e.preventDefault();
      let score = 0;

      Object.entries(answerKey).forEach(([qName, info]) => {
        const inputs = Array.from(document.querySelectorAll(`input[name="${qName}"]`));
        const questionDiv = inputs[0]?.closest(".question");
        if (!questionDiv) return;

        let feedbackEl = questionDiv.querySelector(".q-feedback");
        if (!feedbackEl) {
          feedbackEl = document.createElement("p");
          feedbackEl.className = "q-feedback";
          feedbackEl.style.textAlign = "left";
          feedbackEl.style.marginTop = "10px";
          feedbackEl.style.marginBottom = "0";
          feedbackEl.style.fontSize = "14px";
          questionDiv.appendChild(feedbackEl);
        }

        const checkedIndex = inputs.findIndex((inp) => inp.checked);

        if (checkedIndex === -1) {
          feedbackEl.style.color = "#facc15";
          feedbackEl.textContent = `Pa përgjigje. E saktë: ${info.label} — ${info.reason}`;
        } else if (checkedIndex === info.index) {
          score += 1;
          feedbackEl.style.color = "#2dd4bf";
          feedbackEl.textContent = `Saktë! ${info.reason}`;
        } else {
          feedbackEl.style.color = "#f87171";
          feedbackEl.textContent = `Gabim. Përgjigjja e saktë është ${info.label}: ${info.reason}`;
        }
      });

      const prevBest = Math.min(totalQuestions, Number(localStorage.getItem(HIGH_SCORE_KEY) || 0));
      const bestScore = Math.max(prevBest, score);
      localStorage.setItem(HIGH_SCORE_KEY, String(bestScore));

      document.getElementById("currentScoreText").textContent = `Pikët e tua: ${score} / ${totalQuestions}`;
      document.getElementById("highScoreText").innerHTML = `Rekordi më i lartë (High Score): <strong>${bestScore} / ${totalQuestions}</strong>`;
      summaryBox.scrollIntoView({ behavior: "smooth" });
    });
  }

 
  // 6. BUTONI "KTHEHU NË KRYE" (BACK TO TOP)
  
  const topBtn = document.createElement("button");
  topBtn.textContent = "↑";
  topBtn.setAttribute("aria-label", "Kthehu në krye");
  Object.assign(topBtn.style, {
    position: "fixed",
    bottom: "24px",
    right: "24px",
    width: "44px",
    height: "44px",
    borderRadius: "50%",
    border: "none",
    background: "#2dd4bf",
    color: "#0f172a",
    fontWeight: "bold",
    fontSize: "18px",
    cursor: "pointer",
    display: "none",
    zIndex: "1001",
    boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
  });
  document.body.appendChild(topBtn);

  window.addEventListener("scroll", () => {
    topBtn.style.display = window.scrollY > 250 ? "block" : "none";
  });

  topBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});