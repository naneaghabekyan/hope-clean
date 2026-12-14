// ===== common.js. ընդհանուր գործիքներ, միացված են բոլոր էջերում =====
// Այստեղ են միայն այն փոքր ֆունկցիաները, որոնք օգտագործվում են մի քանի էջում։


// ---------- Գտնել էջի տարրերը ----------

function find(selector) {
  return document.querySelector(selector);
}

function findAll(selector) {
  return document.querySelectorAll(selector);
}

// Հասցեի արժեքը. program.html?id=3 → param("id") = "3"
function param(name) {
  return new URLSearchParams(location.search).get(name);
}


// ---------- Տեքստ և թվեր ----------

// ԱՆՎՏԱՆԳՈՒԹՅՈՒՆ. օգտատիրոջ գրած տեքստը HTML-ի մեջ դնում ենք միայն esc()-ով,
// այլապես <script> գրելով կարելի է կոտրել էջը։
function esc(text) {
  if (text === undefined || text === null) {
    text = "";
  }
  text = String(text);
  text = text.replace(/&/g, "&amp;");
  text = text.replace(/</g, "&lt;");
  text = text.replace(/>/g, "&gt;");
  text = text.replace(/"/g, "&quot;");
  text = text.replace(/'/g, "&#39;");
  return text;
}

// 1500000 → "1 500 000"
function number(n) {
  return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

// 1500000 → "1 500 000 AMD"
function money(n) {
  return number(n) + " AMD";
}

function percent(part, whole) {
  if (whole <= 0) {
    return 0;
  }
  var result = Math.round(part / whole * 100);
  if (result > 100) {
    result = 100;
  }
  return result;
}

// 5 → "05"
function twoDigits(n) {
  if (n < 10) {
    return "0" + n;
  }
  return String(n);
}

// Այսօրվա ամսաթիվը՝ "2026-12-06"
function today() {
  var d = new Date();
  return d.getFullYear() + "-" + twoDigits(d.getMonth() + 1) + "-" + twoDigits(d.getDate());
}

// "2026-10-14" → "14 Oct 2026"
function formatDate(iso) {
  if (!iso) {
    return "—";
  }
  var months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var parts = iso.split("-");
  return Number(parts[2]) + " " + months[Number(parts[1]) - 1] + " " + parts[0];
}

// Քանի օր է մնացել մինչև ամսաթիվը (բացասական՝ արդեն անցել է)
function daysLeft(iso) {
  var ms = new Date(iso + "T00:00:00") - new Date(today() + "T00:00:00");
  return Math.round(ms / 86400000);
}

function deadlineText(program) {
  if (program.status === "completed") {
    return "Completed";
  }
  var d = daysLeft(program.endDate);
  if (d < 0) {
    return "Ended " + (-d) + " days ago";
  }
  if (d === 0) {
    return "Ends today";
  }
  return d + " days left";
}

function donorName(donation) {
  if (donation.donor) {
    return donation.donor;
  }
  return "Anonymous";
}

function frequencyName(frequency) {
  if (frequency === "monthly") {
    return "Monthly";
  }
  if (frequency === "yearly") {
    return "Yearly";
  }
  return "One-time";
}

// Ցուցակի պատճեն՝ ամենանորը առաջինը (field-ը ամսաթվի դաշտն է)
function newestFirst(list, field) {
  var sorted = list.slice();
  sorted.sort(function (a, b) {
    if (a[field] > b[field]) {
      return -1;
    }
    if (a[field] < b[field]) {
      return 1;
    }
    return 0;
  });
  return sorted;
}


// ---------- HTML-ի փոքր կտորներ ----------

// Գունավոր պիտակ
function tag(text, kind) {
  return '<span class="tag tag-' + kind + '">' + esc(text) + "</span>";
}

function statusTag(status) {
  if (status === "draft") {
    return tag("Draft", "draft");
  }
  if (status === "active") {
    return tag("Active", "active");
  }
  if (status === "completed") {
    return tag("Completed", "completed");
  }
  if (status === "approved") {
    return tag("Approved", "active");
  }
  if (status === "rejected") {
    return tag("Rejected", "rejected");
  }
  return tag("Pending", "pending");
}

// Առաջընթացի գիծ՝ տոկոսով և ցանկության դեպքում տեքստով
function progressBar(pc, label) {
  var html = '<div class="progress"><div class="progress-bar" style="width:' + pc + '%"></div></div>';
  if (label) {
    html = html + '<div class="progress-label">' + label + "</div>";
  }
  return html;
}

// Փոքր կոճակ-հղում
function linkButton(href, text) {
  return '<a class="btn btn-small" href="' + href + '">' + esc(text) + "</a>";
}

// «Անուն՝ արժեք» զույգեր. pairs = [["Email", "a@b.am"], ...]
function facts(pairs) {
  var html = "<dl>";
  for (var i = 0; i < pairs.length; i++) {
    var value = esc(pairs[i][1]);
    if (value === "") {
      value = "—";
    }
    html = html + "<div><dt>" + pairs[i][0] + "</dt><dd>" + value + "</dd></div>";
  }
  return html + "</dl>";
}

// Աղյուսակի տողերը. rows = [[բջիջ, բջիջ, ...], ...]
function fillRows(id, rows, columns) {
  var html = "";
  for (var i = 0; i < rows.length; i++) {
    html = html + "<tr>";
    for (var j = 0; j < rows[i].length; j++) {
      html = html + "<td>" + rows[i][j] + "</td>";
    }
    html = html + "</tr>";
  }
  if (rows.length === 0) {
    html = '<tr><td colspan="' + columns + '"><div class="empty">Nothing found.</div></td></tr>';
  }
  document.getElementById(id).innerHTML = html;
}

// <select>-ի մեջ ավելացնում է ընտրանքներ. items = [[արժեք, անուն], ...]
function fillSelect(id, items, selected) {
  var select = document.getElementById(id);
  var html = "";
  for (var i = 0; i < items.length; i++) {
    html = html + '<option value="' + esc(items[i][0]) + '">' + esc(items[i][1]) + "</option>";
  }
  select.innerHTML = select.innerHTML + html;
  if (selected) {
    select.value = selected;
  }
}

// Ծրագրերի ցուցակը [id, անուն] զույգերով՝ fillSelect-ի համար
function programItems(list) {
  var items = [];
  for (var i = 0; i < list.length; i++) {
    items.push([list[i].id, list[i].name]);
  }
  return items;
}

function showNotFound() {
  find("main").innerHTML = '<div class="card">This record does not exist. <a href="dashboard.html">Go to Dashboard</a></div>';
}

// Ձևի կարմիր սխալի տուփը
function showError(message) {
  var box = find("#error");
  box.textContent = message;
  box.hidden = false;
  box.scrollIntoView({ block: "center" });
}


// ---------- Անցում մեկ էջից մյուսը ----------

// Բացում է էջը և ցույց է տալիս կարճ հաղորդագրություն (toast)
function go(url, message) {
  if (message) {
    sessionStorage.setItem("hope-message", message);
  }
  location.href = url;
}


// ---------- Աշխատում է յուրաքանչյուր էջի բացվելիս ----------

loadData();

// Հաղորդագրությունը նախորդ էջից (3 վայրկյան)
var message = sessionStorage.getItem("hope-message");
if (message && find("#toast")) {
  sessionStorage.removeItem("hope-message");
  find("#toast").textContent = message;
  find("#toast").classList.add("show");
  setTimeout(function () {
    find("#toast").classList.remove("show");
  }, 3000);
}




