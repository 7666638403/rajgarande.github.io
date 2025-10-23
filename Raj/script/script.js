// ===== Logo smooth scroll =====
const logoLink = document.querySelector(".logo-link");
logoLink.addEventListener("click", e => {
  e.preventDefault();
  document.querySelector("#home").scrollIntoView({ behavior: "smooth" });
});

// ===== Hamburger toggle =====
const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");
hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// ===== Typing Animation =====
const texts = [
  "Front-End Developer",
  "Electronics Engineer",
  "Embedded Systems Enthusiast",
  "Microcontroller Programmer",
  "Innovator",
  "Tech Enthusiast",
  "Problem Solver",
  "Core Industry Learner"
];
let count = 0, index = 0, currentText = "", letter = "";
function type() {
  if(count === texts.length) count = 0;
  currentText = texts[count];
  letter = currentText.slice(0, ++index);
  document.querySelector(".typing-text").textContent = letter;
  if(letter.length === currentText.length){
    count++; index = 0; setTimeout(type, 1500);
  } else { setTimeout(type, 100); }
}
type();

// ===== Contact Form =====
const scriptURL = "https://script.google.com/macros/s/AKfycbyVaJnbm45EmJrNhHoe0KgC1FlcSuJcdMvpmZEbpk54K8Z6Qw4p8v1If-wGEN3ITp4WwA/exec";
const form = document.getElementById("contactForm");
const msg = document.getElementById("responseMsg");
form.addEventListener("submit", e => {
  e.preventDefault();
  fetch(scriptURL, {
    method: "POST",
    body: JSON.stringify({
      name: form.name.value,
      email: form.email.value,
      mobile: form.mobile.value,
      message: form.message.value
    })
  }).then(res => res.json())
    .then(() => { msg.classList.add("show"); form.reset();
      setTimeout(()=>{msg.classList.remove("show");},3000);
    }).catch(err=>alert("Error sending message: "+err.message));
});

// ===== Counter Animation =====
const counters = document.querySelectorAll('.counter');
counters.forEach(counter => {
  const updateCount = () => {
    const target = +counter.getAttribute('data-target');
    const count = +counter.innerText;
    const increment = Math.ceil(target / 50);
    if(count < target){ counter.innerText = count + increment; setTimeout(updateCount,50); }
    else counter.innerText = target;
  };
  const observer = new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){ updateCount(); observer.unobserve(counter); }
    });
  },{threshold:0.5});
  observer.observe(counter);
});

// ===== Project counter =====
const projectCounter = document.querySelector('.project-counter');
let projectCount = 0;
const projectTarget = +projectCounter.getAttribute('data-target');
const updateProjectCount = () => {
  const increment = Math.ceil(projectTarget / 50);
  if(projectCount < projectTarget){ projectCount += increment; projectCounter.innerText = projectCount; setTimeout(updateProjectCount,50);}
  else projectCounter.innerText = projectTarget;
};
const projectObserver = new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){ updateProjectCount(); projectObserver.unobserve(projectCounter);}
  });
},{threshold:0.5});
projectObserver.observe(projectCounter);

// ===== Scroll Reveal =====
const revealElements = document.querySelectorAll('.bio, .card');
const revealObserver = new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){ entry.target.classList.add('show'); revealObserver.unobserve(entry.target);}
  });
},{threshold:0.3});
revealElements.forEach(el=>revealObserver.observe(el));
