// ============================
// Typing Animation
// ============================

const words = [
  "Software Engineer",
  "Web Developer",
  "App Developer",
  "Professional Designer",
  "AI Assistant Creator",
  "Python Developer",
  "C++ Programmer",
  "DSA & OOP Learner",
  "Data Entry Expert"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;
const typing = document.getElementById("typing");

function typeEffect(){
  if(!typing) return;
  let current = words[wordIndex];

  if(!deleting){
    typing.innerHTML = current.substring(0,charIndex);
    charIndex++;
    if(charIndex > current.length){
      deleting = true;
      setTimeout(typeEffect,1200);
      return;
    }
  }else{
    typing.innerHTML = current.substring(0,charIndex);
    charIndex--;
    if(charIndex < 0){
      deleting = false;
      wordIndex++;
      if(wordIndex === words.length) wordIndex = 0;
    }
  }
  setTimeout(typeEffect, deleting ? 50 : 100);
}
typeEffect();


// ============================
// Smooth Scroll
// ============================

document.querySelectorAll('a[href^="#"]').forEach(link=>{
  link.addEventListener("click", function(e){
    const hash = this.getAttribute("href");
    if(hash.length > 1){
      const target = document.querySelector(hash);
      if(target){
        e.preventDefault();
        target.scrollIntoView({ behavior:"smooth" });
      }
    }
  });
});


// ============================
// Navbar Active State
// ============================

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", ()=>{
  let current = "";
  sections.forEach(sec=>{
    const top = window.scrollY;
    const offset = sec.offsetTop - 120;
    const height = sec.offsetHeight;
    if(top >= offset && top < offset + height) current = sec.getAttribute("id");
  });
  navLinks.forEach(link=>{
    link.classList.remove("active");
    if(link.getAttribute("href") === "#" + current) link.classList.add("active");
  });
});


// ============================
// Counter Animation
// ============================

const counters = document.querySelectorAll(".counter");
const speed = 150;
counters.forEach(counter=>{
  const update = ()=>{
    const target = +counter.getAttribute("data-target");
    const count = +counter.innerText;
    const inc = target / speed;
    if(count < target){
      counter.innerText = Math.ceil(count + inc);
      setTimeout(update, 15);
    }else{
      counter.innerText = target;
    }
  };
  update();
});


// ============================
// Scroll Reveal
// ============================

const reveal = ()=>{
  document.querySelectorAll(".reveal").forEach(box=>{
    const windowHeight = window.innerHeight;
    const revealTop = box.getBoundingClientRect().top;
    if(revealTop < windowHeight - 100) box.classList.add("show");
  });
};
window.addEventListener("scroll", reveal);
reveal();


// ============================
// Scroll To Top Button
// ============================

const topBtn = document.getElementById("topBtn");
window.addEventListener("scroll", ()=>{
  if(!topBtn) return;
  topBtn.style.display = window.scrollY > 500 ? "block" : "none";
});
if(topBtn) topBtn.onclick = ()=> window.scrollTo({ top:0, behavior:"smooth" });


// ============================
// Contact Form
// ============================

const form = document.getElementById("contactForm");
if(form){
  form.addEventListener("submit", function(e){
    e.preventDefault();
    alert("Thank you! Your message has been sent to Muhammad Arif. He'll get back to you soon.");
    form.reset();
  });
}


// ============================
// AI Assistant Widget
// ============================

const aiBtn = document.getElementById("aiBtn");
const aiFab = document.getElementById("aiFab");
const talkAiBtn = document.getElementById("talkAiBtn");
const ctaAiBtn = document.getElementById("ctaAiBtn");
const aiWidget = document.getElementById("aiWidget");
const aiClose = document.getElementById("aiClose");
const aiForm = document.getElementById("aiForm");
const aiText = document.getElementById("aiText");
const aiBody = document.getElementById("aiBody");

function openAi(e){
  if(e) e.preventDefault();
  aiWidget.classList.add("open");
}

[aiBtn, aiFab, talkAiBtn, ctaAiBtn].forEach(btn=>{
  if(btn) btn.addEventListener("click", openAi);
});
if(aiClose) aiClose.onclick = ()=> aiWidget.classList.remove("open");

function addMsg(text, who){
  const div = document.createElement("div");
  div.className = "ai-msg " + who;
  div.textContent = text;
  aiBody.appendChild(div);
  aiBody.scrollTop = aiBody.scrollHeight;
}

function getReply(msgRaw){
  const msg = msgRaw.toLowerCase();

  if(msg.includes("skill") || msg.includes("know"))
    return "Arif works with HTML, CSS, JavaScript, Python, C++, DSA, OOP, plus web and app development and professional UI/UX design.";

  if(msg.includes("contact") || msg.includes("number") || msg.includes("phone"))
    return "You can reach Muhammad Arif at 0331-9998552 or email muhammadarif.connect@gmail.com.";

  if(msg.includes("email"))
    return "Arif's email is muhammadarif.connect@gmail.com.";

  if(msg.includes("service") || msg.includes("offer"))
    return "Arif offers web development, app development, UI/UX design, AI assistant creation, and data entry services.";

  if(msg.includes("hire") || msg.includes("price") || msg.includes("cost"))
    return "To discuss hiring or pricing, please use the contact form or message him directly at 0331-9998552.";

  if(msg.includes("project") || msg.includes("portfolio"))
    return "Arif has built 40+ projects spanning websites, apps, and AI tools. Check the Portfolio section above to see examples.";

  if(msg.includes("hi") || msg.includes("hello") || msg.includes("salam"))
    return "Hello! I'm here to help with anything about Muhammad Arif's work, skills or contact info.";

  return "I can tell you about Arif's skills, services, projects, or how to contact him — what would you like to know?";
}

if(aiForm){
  aiForm.addEventListener("submit", function(e){
    e.preventDefault();
    const val = aiText.value.trim();
    if(!val) return;
    addMsg(val, "user");
    aiText.value = "";
    setTimeout(()=> addMsg(getReply(val), "bot"), 500);
  });
  
}
// =========================================================
// Muhammad Arif — Portfolio | script.js
// =========================================================

document.addEventListener('DOMContentLoaded', () => {

  // Enable JS-powered scroll reveal (CSS only hides .reveal
  // elements when this class is present, so content never
  // disappears if this script fails to load)
  document.body.classList.add('js-ready');

  // ---------- Scroll Reveal ----------
  const revealEls = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    revealEls.forEach((el) => observer.observe(el));
  } else {
    // Fallback for very old browsers: just show everything
    revealEls.forEach((el) => el.classList.add('active'));
  }

  // ---------- Back to Top Button ----------
  const topBtn = document.getElementById('topBtn');

  if (topBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) {
        topBtn.classList.add('show');
      } else {
        topBtn.classList.remove('show');
      }
    });

    topBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ---------- AI Assistant Widget ----------
  const aiWidget = document.getElementById('aiWidget');
  const aiBtn = document.getElementById('aiBtn');
  const aiFab = document.getElementById('aiFab');
  const aiClose = document.getElementById('aiClose');
  const aiForm = document.getElementById('aiForm');
  const aiText = document.getElementById('aiText');
  const aiBody = document.getElementById('aiBody');

  function openWidget() {
    aiWidget.classList.add('open');
  }
  function closeWidget() {
    aiWidget.classList.remove('open');
  }

  if (aiBtn) aiBtn.addEventListener('click', openWidget);
  if (aiFab) aiFab.addEventListener('click', openWidget);
  if (aiClose) aiClose.addEventListener('click', closeWidget);

  // Simple canned-response assistant
  const responses = [
    {
      keys: ['skill', 'skills', 'tech', 'stack'],
      reply: "Arif works with Python, C++, C#/.NET, Java, JavaScript, HTML/CSS, SQL, and PyQt for desktop GUIs. Check the Skills page for the full list!"
    },
    {
      keys: ['service', 'services', 'offer'],
      reply: "Arif offers Web Development, App Development, UI/UX Design, and AI Assistant integrations. Head over to the Services page for details."
    },
    {
      keys: ['project', 'projects', 'portfolio', 'work'],
      reply: "Arif has built Hotel & School Management Systems, a Mega Mart POS, 20+ portfolio sites, 17+ games, and more — take a look at the Portfolio page."
    },
    {
      keys: ['contact', 'email', 'phone', 'reach', 'hire'],
      reply: "You can reach Arif at muhammadarif.connect@gmail.com or 0331-9998552. There's also a contact form on the Contact page."
    },
    {
      keys: ['hello', 'hi', 'hey', 'salam'],
      reply: "Hey there! 👋 Ask me about Arif's skills, services, projects, or how to get in touch."
    }
  ];

  function getReply(message) {
    const lower = message.toLowerCase();
    for (const item of responses) {
      if (item.keys.some((key) => lower.includes(key))) {
        return item.reply;
      }
    }
    return "Thanks for your message! For a detailed answer, please reach out directly at muhammadarif.connect@gmail.com.";
  }

  function addMessage(text, sender) {
    const msg = document.createElement('div');
    msg.className = `ai-msg ${sender}`;
    msg.textContent = text;
    aiBody.appendChild(msg);
    aiBody.scrollTop = aiBody.scrollHeight;
  }

  if (aiForm) {
    aiForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const message = aiText.value.trim();
      if (!message) return;

      addMessage(message, 'user');
      aiText.value = '';

      setTimeout(() => {
        addMessage(getReply(message), 'bot');
      }, 400);
    });
  }

});