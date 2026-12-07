/* =====================================================================
   HOPE charity website - script.js   (used by every page)

   HOW TO READ THIS FILE
   - const x = 5;       a box called x with a value that never changes.
   - let y = 5;         a box called y whose value can change later.
   - function name() {} a small recipe. The HTML starts it with onclick="name()".
   - if (a === b) {}    do something only when a is equal to b.
   - for (...) {}       repeat the same steps for every item in a list.
   - `text ${value}`    text between backticks can use several lines, and
                        ${value} puts a value inside the text.
   - // text            a comment: the computer ignores it.
   ===================================================================== */


/* ---------- 1. DATA: change the programs and donations here ---------- */

// id = part of the page address, category = filter group, tag = label on the card,
// color = tag colour, text = short description, raised/goal = dollars,
// image = file name in images/, days = days left, people = supporters,
// done = true for completed programs
const programs = [
  { id: "after-school", category: "education", tag: "Education", color: "", title: "After-School Learning Centers", text: "Quality education and a safe space for children in rural communities.", raised: 12000, goal: 20000, image: "education", days: 24, people: 58, group: "Children in rural communities" },
  { id: "child-health", category: "healthcare", tag: "Healthcare", color: "tag-red", title: "Children’s Health Support", text: "Providing essential care and medical treatment for children in need.", raised: 8500, goal: 15000, image: "health", days: 21, people: 47, group: "Children and their families" },
  { id: "food", category: "families", tag: "Support for families", color: "tag-yellow", title: "Food Assistance for Families", text: "Delivering food packages to vulnerable families across Armenia.", raised: 14250, goal: 25000, image: "food", days: 19, people: 66, group: "Vulnerable families" },
  { id: "infrastructure", category: "community", tag: "Community development", color: "tag-green", title: "Community Infrastructure", text: "Improving basic infrastructure for stronger, more resilient communities.", raised: 8300, goal: 16000, image: "community", days: 33, people: 35, group: "Rural communities" },
  { id: "emergency", category: "emergency", tag: "Emergency relief", color: "tag-purple", title: "Emergency Relief", text: "Providing urgent assistance to communities affected by natural disasters and crisis.", raised: 18000, goal: 30000, image: "emergency", days: 15, people: 92, group: "Communities affected by crisis" },
  { id: "youth", category: "community", tag: "Youth development", color: "tag-yellow", title: "Youth Development", text: "Empowering young people through education and community projects.", raised: 10500, goal: 20000, image: "youth", days: 29, people: 44, group: "Young people" },
  { id: "scholarships", category: "education", tag: "Education", color: "", title: "Scholarships for Rural Students", text: "Helping talented students access higher education.", raised: 24600, goal: 40000, image: "scholarship", days: 18, people: 73, group: "High school and university students",
    intro: "We provide scholarships to talented students from rural and underserved communities, helping them pursue higher education and unlock their potential.",
    about: "This program supports promising students from rural and financially disadvantaged families by providing scholarships, mentorship and learning resources. Our goal is to give them the opportunity to continue their education and become future leaders who contribute to the development of their communities.",
    who: "Motivated students from rural and underserved communities across Armenia, particularly those who demonstrate academic excellence and a strong commitment to personal and community development.",
    info: [
      { title: "Tuition support", text: "Covering full or partial tuition fees", icon: "bi-mortarboard" },
      { title: "Learning resources", text: "Access to books, courses and equipment", icon: "bi-book" },
      { title: "Mentorship", text: "Guidance from professionals", icon: "bi-people" },
      { title: "Long-term impact", text: "Empowering future leaders", icon: "bi-graph-up" } ] },
  { id: "digital-skills", category: "education", tag: "Education", color: "", title: "Digital Skills for Youth", text: "Providing technology education and future-ready skills.", raised: 4200, goal: 10000, image: "digital", days: 30, people: 31, group: "Young people aged 14 to 24" },
  { id: "teachers", category: "education", tag: "Education", color: "", title: "Teacher Training Program", text: "Training and tools for teachers in village schools.", raised: 6400, goal: 12000, image: "training", days: 27, people: 40, group: "Teachers in village schools" },
  { id: "library", category: "education", tag: "Education", color: "", title: "School Library Renovation", text: "New books and furniture for village school libraries.", raised: 12000, goal: 12000, image: "about-library", people: 88, group: "Village school students", done: true },
  { id: "winter", category: "families", tag: "Support for families", color: "tag-yellow", title: "Winter Warmth Packages", text: "Heating and warm clothing for families in mountain villages.", raised: 8000, goal: 8000, image: "food", people: 61, group: "Families in mountain villages", done: true }
];

// Shown on the program page when a program has no "info" of its own
const defaultInfo = [
  { title: "Direct support", text: "Your gift reaches people in need", icon: "bi-heart" },
  { title: "Local partners", text: "We work with trusted communities", icon: "bi-people" },
  { title: "Open reports", text: "See how funds are used", icon: "bi-file-earmark-text" },
  { title: "Lasting impact", text: "Building a brighter future", icon: "bi-graph-up" }
];

// Rows of the "Donation history" page (newest first)
const donations = [
  { date: "Oct 14, 2026", title: "Education for Every Child", image: "education", type: "Monthly", amount: 10, program: "after-school" },
  { date: "Sep 3, 2026", title: "Healthcare for Communities", image: "health", type: "Monthly", amount: 10, program: "child-health" },
  { date: "Aug 12, 2026", title: "Support for Vulnerable Families", image: "food", type: "One-time", amount: 30, program: "food" },
  { date: "Jun 1, 2026", title: "Community Development", image: "community", type: "One-time", amount: 15, program: "infrastructure" },
  { date: "May 15, 2026", title: "Digital Skills For Youth", image: "digital", type: "One-time", amount: 5, program: "digital-skills" }
];

// The active monthly donations
const monthly = [
  { id: "edu", title: "Education for Every Child", amount: 10, next: "Nov 15, 2026" },
  { id: "health", title: "Healthcare for Communities", amount: 10, next: "Nov 22, 2026" }
];

const reviews = [
  { name: "Karine S.",   role: "Volunteer", image: "images/kara.jpg",
    text: "Volunteering with Hope has been one of the most meaningful experiences in my life. I’ve met inspiring people and seen how real change happens." },
  { name: "Armen M.", role: "Donor", image: "images/armen.jpg",
    text: "It gives me great joy to support an organization that makes a difference in people’s lives. Hope brings transparency and real impact." },
  { name: "Nane A.",  role: "Donor", image: "images/nane.jpg",
    text: "I like that I can see exactly where my donation goes. Every project is explained clearly, and the updates make me feel part of the result." },
  { name: "Yelena H.", role: "Beneficiary", image: "images/yelena.jpg",
    text: "When I needed help the most, Hope was there. I will never forget the support and kindness I received during that difficult time." },
  { name: "Aram N.",   role: "Volunteer", image: "images/aram1.jpg",
    text: "Volunteering with Hope has been one of the most meaningful experiences in my life. I’ve met inspiring people and seen how real change happens." },
  { name: "Karen M.", role: "Donor", image: "images/karen.jpg",
    text: "It gives me great joy to support an organization that makes a difference in people’s lives. Hope brings transparency and real impact." }
  
  ];


/* ---------- 2. SMALL HELPERS ---------- */

const page = document.body.id;     // which page is open: "home", "about", ...
const accountPages = ["history", "monthly", "manage", "settings", "profile"];

// Reads the value from the address: "program.html?id=food" gives "food"
function getValue() {
  return location.search.split("=")[1];
}

// Finds a program by its id. If there is no such program, gives the first one.
function findProgram(id) {
  for (let i = 0; i < programs.length; i++) {
    if (programs[i].id === id) {
      return programs[i];
    }
  }
  return programs[0];
}

function percent(p) {
  return Math.round(p.raised / p.goal * 100);
}

function money(number) {
  return "$" + number.toLocaleString("en-US");     // 12000 becomes $12,000
}

// Puts a text inside the element that has this id
function setText(id, text) {
  document.getElementById(id).innerHTML = text;
}

// Makes one button look "selected" and the other buttons in its row normal
function highlight(button) {
  const buttons = button.parentNode.children;
  for (let i = 0; i < buttons.length; i++) {
    buttons[i].classList.remove("on");
  }
  button.classList.add("on");
}

// Remembers which monthly donations were cancelled (in the browser)
function cancelledList() {
  return localStorage.getItem("cancelled") || "";   // "a || b" means: use a, or b if a is empty
}


/* ---------- 3. PARTS SHARED BY EVERY PAGE ---------- */

function makeHeader() {
  let signIn = `<a href="sign_in.html" class="${page === 'login' || page === 'signup' ? 'on' : ''}" >Sign In</a>`;
  let avatar = "";

  if (accountPages.includes(page)) {
    signIn = "";
    avatar = `
    <details class="who-profile">
        <summary>
            <span class="avatar"><i class="bi bi-person"></i></span>
            <i class="bi bi-chevron-down"></i>
        </summary>

        <div class="profile-menu">
            <a href="profile.html">Profile</a>
            <a href="index.html">Log out</a>
        </div>
    </details>`;
  }

  return `
    <div class="header">
      <div class="header-in">
        <a class="logo" href="index.html">Hope</a>
        <div class="menu">
          <a href="about.html" class="${page === 'about' ? 'on' : ''}">About Us</a>
          <a href="programs.html" class="${page === 'programs' ? 'on' : ''}">Programs</a>
          <a href="volunteering.html" class="${page === 'volunteering' ? 'on' : ''}">Volunteering</a>
          <a href="contact.html" class="${page === 'contact' ? 'on' : ''}">Contact Us</a>
          ${signIn}
          <a class="donate-btn" href="donate.html">Donate</a>
          <span><i class="bi bi-globe2"></i> En</span>
          ${avatar}
        </div>
      </div>
    </div>`;
}


function makeCta() {
  return `
    <div class="cta">
      <div class="circle" style="left:-150px; top:-60px; width:400px; height:340px;"></div>
      <div class="circle" style="right:-120px; bottom:-150px; width:380px; height:280px;"></div>
      <div class="box">
        <h2><i class="bi bi-flower1"></i> Be part of a kinder, stronger Armenia</h2>
        <p>Your support helps us create opportunities and brighter futures for those who need it most.</p>
        <a class="btn home-btn" href="donate.html">Make a donation <i class="bi bi-arrow-right"></i></a>
      </div>
    </div>`;
}

function makeFooter(light) {
  const social = `<a><i class="bi bi-facebook"></i></a><a><i class="bi bi-instagram"></i></a><a><i class="bi bi-linkedin"></i></a><a><i class="bi bi-youtube"></i></a>`;
  if (light) {                                   // the light footer of the program page
    return `
      <div class="footer-light">
        <div class="wave"></div>
        <div class="light-cols">
          <div class="a"><h3>Hope</h3><p>We support people, empower communities, and create opportunities for a better tomorrow.</p></div>
          <div class="b"><h4>Quick Links</h4><div class="links"><a href="about.html">About Us</a><a>Volunteering</a><a href="programs.html">Programs</a><a href="contact.html">Contact Us</a></div></div>
          <div class="c"><h4>Follow Us</h4><div class="social">${social}</div></div>
          <div class="motto">Small acts<br>create big change</div>
        </div>
      </div>`;
  }
  return `
    <div class="footer">
      <div class="box">
        <div class="footer-cols">
          <div class="col1">
            <h3>Hope</h3>
            <p class="white">People. Communities. Brighter Futures.</p>
            <p>We believe in a more inclusive and empowered Armenia, where every person has the opportunity to grow and thrive.</p>
            <div class="social">${social}</div>
          </div>
          <div class="col2">
            <a href="about.html">About Us</a>
            <a href="programs.html">Programs</a>
            <a>Volunteering</a>
            <a href="contact.html">Contact Us</a>
          </div>
          <div class="col3">
            <h3>Get updates</h3>
            <p>Subscribe to our newsletter to receive news about our programs and upcoming opportunities.</p>
            <div class="signup">
              <input id="email" placeholder="Your email">
              <button onclick="if (emailCheck()) alert('Thank you for subscribing!'); else alert('Enter valid email');">
              <i class="bi bi-arrow-right"></i>
              </button>
            </div>
          </div>
        </div>
        <div class="bottom">
          <span>© 2026 Hope. All rights reserved.</span>
          <span><a>Privacy Policy</a><a>Terms of Use</a></span>
        </div>
      </div>
    </div>`;
}

// The menu on the left of the account pages
function makeSidebar() {
  let active = page;
  if (page === "manage") {
    active = "monthly";                          // "manage" belongs to "Monthly donations"
  }
  const links = [
    { id: "history", href: "history.html", icon: "bi-clock", text: "Donation history" },
    { id: "monthly", href: "monthly.html", icon: "bi-calendar3", text: "Monthly donations" },
    { id: "settings", href: "settings.html", icon: "bi-gear", text: "Settings" }
  ];
  let html = `<div class="who"><a href="profile.html"><span class="avatar">AM</span></a><div>Anna Manukyan</div></div>`; //ավելացնել լինկ դեպի պռոֆիլ
  for (let i = 0; i < links.length; i++) {
    const link = links[i];
    let attributes = "";
    { attributes += ` href="${link.href}"`; }       // no href = no link yet
    if (link.id === active) { attributes += ` class="current"`; }
    if (link.id === "settings") { html += `<hr>`; }
    html += `<a${attributes}><i class="bi ${link.icon}"></i>${link.text}</a>`;
  }
  return html;
}

// One program card. look = "card" (home page) or "pcard" (programs page)
function makeCard(p, type) {
  const link = "program.html?id=" + p.id;
  let buttons = `<a class="btn btn-small" href="donate.html?program=${p.id}">Donate</a><a class="btn btn-small btn-white">Volunteer</a>`;
  if (p.done) {
    buttons = `<a class="btn btn-small btn-white" href="${link}">View details</a>`;   // completed: no Donate / Volunteer
  }
  let tag = "";
  if (type === "pcard") {
    tag = `<span class="tag ${p.color}">${p.tag}</span>`;
  }
  return `
    <div class="${type}">
      <a href="${link}"><img src="images/${p.image}.jpg" alt=""></a>
      ${tag}
      <h3>${p.title}</h3>
      <p class="desc">${p.text}</p>
      <div class="money"><span>${money(p.raised)} raised of ${money(p.goal)}</span><span>${percent(p)}%</span></div>
      <div class="bar"><div style="width:${percent(p)}%"></div></div>
      <div class="buttons">${buttons}</div>
    </div>`;
}


/* ---------- 4. HOME PAGE ---------- */

function showCategory(button, category) {      // called by the tabs
  highlight(button);
  drawHomeCards(category);
}

// Shows the cards of one category inside the slider
function drawHomeCards(category) {
  let html = "";
  for (let i = 0; i < programs.length; i++) {
    if (programs[i].category === category && programs[i].done !== true) {
      html += makeCard(programs[i], "card");
    }
  }
  document.getElementById("slider").innerHTML = html;
  document.getElementById("slider").scrollLeft = 0;
}

function makeReview(review) {
  return `
    <div class="quote"><img class="avatar" src="${review.image}" alt="${review.name}">
      <div>
        <p>“${review.text}”</p>
        <b>${review.name}</b>
        <small>${review.role}</small>
      </div>
      <span class="quote-mark">”</span>
    </div>`;
}

function drawHomeReviews() {
  let html = "";
  for (let i = 0; i < reviews.length; i++) {
    html += makeReview(reviews[i]);
  }
  document.getElementById("voices-slider").innerHTML = html;
  document.getElementById("voices-slider").scrollLeft = 0;
}


function slide(distance,id) {                     // called by the arrows
  document.getElementById(id).scrollLeft += distance;
}


/* ---------- 5. PROGRAMS PAGE ---------- */

let chosenStatus = "active";                   // "active" or "done"
let chosenCategory = "all";                    // "all", "education", ...

function drawPrograms() {
  let html = "";
  for (let i = 0; i < programs.length; i++) {
    const p = programs[i];
    let statusOk = false;
    if (chosenStatus === "done" && p.done === true) { statusOk = true; }
    if (chosenStatus === "active" && p.done !== true) { statusOk = true; }
    let categoryOk = false;
    if (chosenCategory === "all" || chosenCategory === p.category) { categoryOk = true; }
    if (statusOk && categoryOk) {              // show the card only if both are right
      html += makeCard(p, "pcard");
    }
  }
  document.getElementById("grid").innerHTML = html;
}

function chooseStatus(button, status) {
  highlight(button);
  chosenStatus = status;
  drawPrograms();
}

function chooseCategory(button, category) {
  highlight(button);
  chosenCategory = category;
  drawPrograms();
}


/* ---------- 6. PROGRAM PAGE (program.html?id=food) ---------- */

function startProgram() {
  const p = findProgram(getValue());
  const about = p.about || p.text + " Every donation goes directly to the people and communities we serve, with regular updates on how funds are used.";
  const who = p.who || "Families and communities across Armenia who need support the most, especially those who live far from big cities.";
  const info = p.info || defaultInfo;
  let motto = "Small acts, big change";
  if (p.category === "education") { motto = "Education today, brighter tomorrows"; }

  document.title = p.title + " - HOPE";
  setText("crumb-tag", p.tag);
  setText("crumb-title", p.title);
  setText("tag", p.tag);
  setText("title", p.title);
  setText("intro", p.intro || p.text);
  setText("group", p.group);
  setText("group2", p.group);
  setText("about", about);
  setText("who", who);
  setText("motto", motto);
  setText("raised", money(p.raised));
  setText("goal", money(p.goal));
  setText("percent", percent(p) + "%");
  setText("people", p.people + " supporters");
  setText("time", p.days + " days left");
  document.getElementById("image").src = "images/" + p.image + ".jpg";
  document.getElementById("bar").style.width = percent(p) + "%";
  document.getElementById("donate-link").href = "donate.html?program=" + p  .id;

  let infoHtml = "";
  for (let i = 0; i < info.length; i++) {
    infoHtml += `<div><div class="icon"><i class="bi ${info[i].icon}"></i></div><div><b>${info[i].title}</b><small>${info[i].text}</small></div></div>`;
  }
  document.getElementById("info").innerHTML = infoHtml;

  if (p.done) {                                // completed programs: no buttons
    setText("time", "Completed");
    document.getElementById("buttons").style.display = "none";
  }
}


/* ---------- 7. DONATE PAGE ---------- */

let frequency = "Monthly";

function startDonate() {
  let options = `<option value="">Select a program</option>`;
  for (let i = 0; i < programs.length; i++) {
    if (programs[i].done !== true) {
      options += `<option value="${programs[i].id}">${programs[i].title}</option>`;
    }
  }
  document.getElementById("program").innerHTML = options;
  document.getElementById("program").value = getValue() || "";   // from donate.html?program=food
}

function chooseFrequency(button) {
  highlight(button);
  frequency = button.innerHTML;
  if (frequency === "Monthly") {
    document.getElementById("note").style.display = "block";
  } else {
    document.getElementById("note").style.display = "none";
  }
}

function makeThumb(program) {
  const select = document.getElementById("program");
  const current = select.options[select.selectedIndex].text;

  if (program.title === current){
    return `
    <a class="thumb" style="border-color: var(--blue); " href="program.html?id=${program.id}">
      <img src="images/${program.image}.jpg" alt="">
      <b>${program.title}</b>
    </a>`;
  }
  return `
    <a class="thumb" href="program.html?id=${program.id}">
      <img src="images/${program.image}.jpg" alt="">
      <b>${program.title}</b>
    </a>`;
}

function drawDonateThumbs() {
  let html = "";
  for (let i = 0; i < programs.length; i++) {
    if (programs[i].done !== true) { 
       
      html += makeThumb(programs[i]);
    }
  }
  document.getElementById("thumbs").innerHTML = html;
  document.getElementById("thumbs").scrollLeft = 0;
}


// The $25 / $50 / $100 buttons. "Other" (0) empties the box so the person can type.
function chooseAmount(button, amount) {
  highlight(button);
  const box = document.getElementById("amount");
  if (amount === 0) {
    box.value = "";
    box.focus();
  } else {
    box.value = amount;
  }
}

function continueToPayment() {
  const select = document.getElementById("program");
  const amount = document.getElementById("amount").value;
  const first = document.getElementById("first").value;
  const last = document.getElementById("last").value;
  const email = document.getElementById("email").value;


  if (amount === "" || first === "" || last === "" || email === "") {
    alert("Please fill in all the required fields properly.");
    
    return;
  }

  if (!emailCheck()) {                  
    alert("Please enter a valid email address.");
    return;
  }

  if (!phoneCheck()) {                  
    alert("Please enter a valid phone number address.");
    return;
  }

  if(select.options[select.selectedIndex].text !== "Select a program"){
     sessionStorage.setItem("program", select.options[select.selectedIndex].text);
  }
  else {
    sessionStorage.removeItem("program");
  }
 
  sessionStorage.setItem("frequency", frequency);
  sessionStorage.setItem("amount", amount);
  location.href = "payment.html";
}

function emailCheck(){
  const email = document.getElementById("email").value;
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(email)) {
        return false;
 }
 return true;
}

function phoneCheck(){
  const phone = document.getElementById("phone").value;

  if(phone === ""){
    return true;
  }
  const phonePattern = /^\+?[0-9]{8,15}$/;

  if (!phonePattern.test(phone)) {
        return false;
  }
  return true;
}


/* ---------- 8. PAYMENT PAGE ---------- */

function startPayment() {
  let program = sessionStorage.getItem("program");
  let amount = sessionStorage.getItem("amount");
  let kind = sessionStorage.getItem("frequency");
  if(program === null){
     document.getElementById("row-program").style.display = "none";
  }
  else {
    setText("s-program", program);
  }
  setText("s-frequency", kind);
  setText("s-amount", "$" + amount);
  setText("pay-amount", "$" + amount);
}

function showCVV(first,second) {
    let cvv = document.getElementById(first);
    let eye = document.getElementById(second);

    if (cvv.type === "password") {
        cvv.type = "text";
        eye.classList.remove("bi-eye-slash");
        eye.classList.add("bi-eye");
    }
    else {
        cvv.type = "password";
        eye.classList.remove("bi-eye");
        eye.classList.add("bi-eye-slash");
    }
}

function validExpiry(expiry) {
    const pattern = /^(0[1-9]|1[0-2])\/(\d{2})$/;

    if (!pattern.test(expiry)) {
        return false;
    }

    const [month, year] = expiry.split("/").map(Number);

    const now = new Date();
    const currentMonth = now.getMonth() + 1;
    const currentYear = now.getFullYear() % 100;

    if (year < currentYear ||
        (year === currentYear && month < currentMonth)) {
        return false;
    }

    return true;
}

function formatExpiry(input) {
    let value = input.value.replace(/\D/g, "").slice(0, 4);

    if (value.length >= 3) {
        value = value.slice(0, 2) + "/" + value.slice(2);
    }

    input.value = value;
}

function pay() {
    const card = document.getElementById("card").value;
    const expiry = document.getElementById("expiry").value;
    const cvv = document.getElementById("cvv").value;

    if (card.length !== 16 || !/^\d{16}$/.test(card)) {
        alert("Card number must contain exactly 16 digits.");
        return;
    }

    if (!validExpiry(expiry)) {
        alert("Please enter a valid expiry date (MM/YY).");
        return;
    }

    if (!/^\d{3,4}$/.test(cvv)) {
        alert("CVV must contain 3 or 4 digits.");
        return;
    }

    setText("pay-card",
        `<div class="thanks">
            <img src="images/hope-logo-nane.png" alt="HOPE" class="login-logo">
            <h1>Thank you!</h1>
            <p>Your donation will make a real difference.</p>
            <a href="programs.html" class="thanks-btn">View our programs</a>
        </div>`);
}


/* ---------- 9. CONTACT PAGE ---------- */

function sendMessage() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const topic = document.getElementById("topic").value;
  const message = document.getElementById("message").value;
  if (name === "" || email === "" || topic === "" || message === "") {
    alert("Please fill in all the fields.");
  } else if (!email.includes("@")) {
    alert("Please enter a valid email address.");
  } else {
    alert("Thank you! We will get back to you soon.");
  }
}


/* ---------- 10. ACCOUNT PAGES ---------- */

function startHistory() {
  let html = "";
  for (let i = 0; i < donations.length; i++) {
    const d = donations[i];
    html += `
      <div class="table-row">
        <div class="c1">${d.date}</div>
        <div class="c2"><img src="images/${d.image}.jpg" alt="">${d.title}</div>
        <div class="c3">${d.type}</div>
        <div class="c4">${d.amount} $</div>
        <div class="c5"><a class="blue-link" href="program.html?id=${d.program}">View details <i class="bi bi-arrow-right"></i></a></div>
        <i class="bi bi-file-earmark-text" style="font-size:20px;"></i>
      </div>`;
  }
  document.getElementById("rows").innerHTML = html;
}

// "Newest first" / "Oldest first": the rows are written newest first,
// so for "Oldest first" we simply show them upside down.
function sortRows(select) {
  if (select.value === "old") {
    document.getElementById("rows").style.flexDirection = "column-reverse";
  } else {
    document.getElementById("rows").style.flexDirection = "column";
  }
}

function startMonthly() {
  let html = "";
  let count = 0;
  for (let i = 0; i < monthly.length; i++) {
    const m = monthly[i];
    if (cancelledList().includes(m.id) === false) {      // skip the cancelled ones
      count = count + 1;
      html += `
        <div class="donation">
          <div>
            <h3>${m.title}</h3>
            <small>${m.amount} $ / month</small><br><br>
            <small>Next payment</small><br><b>${m.next}</b>
          </div>
          <div style="text-align:right;">
            <span class="status">● Active</span><br><br>
            <a class="btn btn-white btn-small" href="manage.html?id=${m.id}">Manage <i class="bi bi-arrow-right"></i></a>
          </div>
        </div>`;
    }
  }
  if (count === 0) {
    html = `<p style="margin-top:30px;">You have no active monthly donations.</p>`;
  }
  document.getElementById("list").innerHTML = html;
  setText("count", count + " programs");
}

function startManage() {
  let m = monthly[0];
  for (let i = 0; i < monthly.length; i++) {
    if (monthly[i].id === getValue()) { m = monthly[i]; }
  }
  if (cancelledList().includes(m.id)) {        // already cancelled: go back to the list
    location.href = "monthly.html";
    return;
  }
  setText("m-title", m.title);
  setText("m-line", m.amount + " $ / month");
  setText("m-next", "Next payment: " + m.next);
}

function cancelDonation() {
  if (confirm("Cancel this monthly donation?")) {
    localStorage.setItem("cancelled", cancelledList() + " " + getValue());
    location.href = "monthly.html";
  }
}

function saveSettings() {
  alert("Your changes were saved.");
}

/*-----------Project Request-----------*/
function saveData(check = true) {
    const inputs = document.querySelectorAll("input, textarea, select");

    for (let i = 0; i < inputs.length; i++) {

        if (check && !inputs[i].checkValidity()) {
            return false;
        }

        sessionStorage.setItem(inputs[i].id, inputs[i].value);
    }

    return true;
}

function loadData() {
    const inputs = document.querySelectorAll("input, textarea, select");

    inputs.forEach(input => {
        const savedValue = sessionStorage.getItem(input.id);

        if (savedValue !== null) {
            input.value = savedValue;
        }
    });
}

const requestpages = ["details.html", "solution.html", "contacts.html"];

function nextPage() {
    if(!saveData()){
      alert("Please fill in all the required fields properly.");
      return;
    };

    const currentPage = window.location.pathname.split("/").pop();
    const index = requestpages.indexOf(currentPage);

    if (index < requestpages.length - 1) {
        window.location.href = requestpages[index + 1];
    }
}

function backPage() {
    saveData(false);
    

    const currentPage = window.location.pathname.split("/").pop();
    const index = requestpages.indexOf(currentPage);

    if (index > 0) {
        window.location.href = requestpages[index - 1];
    }
}

function countCharacters(first, second, check = false) {
    const text = document.getElementById(first).value;
    const count = document.getElementById(second);
    
    if(text.length === 0){
        count.innerHTML = "The block can't be empty.";
        count.classList.add("bad");
    }
    else if(check && text.length < 250) {
        count.innerHTML = "You haven't entered 250 characters.";
        count.classList.add("bad");
    }
    else {
        count.innerHTML = text.length + " characters (minimum 250 characters)";
        count.classList.remove("bad");
    }
}

function emptyCheck(first, second) {
    const text = document.getElementById(first).value;
    const count = document.getElementById(second);

    if(text.length === 0){
        count.innerHTML = "The block can't be empty.";
        count.classList.add("bad");
    }
    else{
      count.innerHTML = "";
    }
}

function validDate(date) {
    const temp = document.getElementById(date).value;

    const now = new Date();
    const today = now.getFullYear() + "-" +
        String(now.getMonth() + 1).padStart(2, "0") + "-" +
        String(now.getDate()).padStart(2, "0");

    const note = document.getElementById("date-note");

    if (date === "start-date") {
        if (temp < today) {
            note.innerHTML = "The date cannot be earlier than today.";
            return;
        }
        document.getElementById("end-date").disabled = false;
    }
    else if(date === "end-date") {
        const start = document.getElementById("start-date").value;

        if (start !== "" && temp < start) {
            note.innerHTML = "The end date cannot be earlier than the start date.";
            return;
        }
    }

    note.innerHTML = "";
}

function validAmount() {
  const amount = document.getElementById("amount").value;
  const note = document.getElementById("amount-note");

  if(amount <= 0){
    note.innerHTML = "The amount can't be 0 or less.";
    return;
  }
  note.innerHTML = "";
}

function sendRequest() {
  const first = document.getElementById("first").value;
  const last = document.getElementById("last").value;
  const email = document.getElementById("email").value;
  const phone = document.getElementById("phone").value;
  if (first === "" || last === "" || email === "" || phone === "") {
    alert("Please fill in all the card details.");
    return;
  }
  if (!emailCheck()) {                  
    alert("Please enter a valid email address.");
    return;
  }

  if (!phoneCheck()) {                  
    alert("Please enter a valid phone number address.");
    return;
  }
  setText("contacts", `
        <div class="thanks">
            <img src="images/hope-logo-nane.png" alt="HOPE" class="login-logo">
            <h1>Thank you!</h1>
            <p></p>
            <p>Your request has been successfully submitted and will be carefully reviewed by our team.</p>
            <p>Due to the high volume of requests, please allow up to 5 business days for a response.</p>
            <a href="programs.html" class="thanks-btn">View our programs</a>
        </div>
    `);
}

window.onload = function () {
    loadData();
};



/* ---------- 11. START: build the shared parts and run the page ---------- */

document.getElementById("header").innerHTML = makeHeader();
const footer = document.getElementById("footer");

if (footer) {
    footer.innerHTML = makeFooter(footer.className === "light");
}
if (document.getElementById("cta") !== null) {
  document.getElementById("cta").innerHTML = makeCta();
}
if (document.getElementById("sidebar") !== null) {
  document.getElementById("sidebar").innerHTML = makeSidebar();
}


if (page === "home") {
   drawHomeCards("education"); 
   drawHomeReviews();
}

else if (page === "programs") {
  if (location.search === "?done") {            // the link "View completed projects" opens the Completed tab
    chooseStatus(document.getElementById("tab-done"), "done");
  } else {
    drawPrograms();
  }
}
else if (page === "program") { startProgram(); }
else if (page === "donate") { startDonate(); drawDonateThumbs();}
else if (page === "payment") { startPayment(); }
else if (page === "history") { startHistory(); }
else if (page === "monthly") { startMonthly(); }
else if (page === "manage") { startManage(); }
