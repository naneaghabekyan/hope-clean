
//dashboard
// Տեքստը դնում է էջի այն տարրի մեջ, որի id-ն տվել ենք
function show(id, text) {
  find("#" + id).innerHTML = text;
}

// Տվյալները 
var programs = data.programs;
var donations = data.donations;
var pendingVolunteerCount = volunteersWithStatus("pending").length;
var pendingRequestCount = pendingRequests().length;
var noProgram = unassignedBeneficiaries().length;
var notDistributed = undistributedDonations().length;
var totalDonated = sumAmounts(donations);

// Բոլոր ծրագրերի նպատակների գումարը (սևագրերը չենք հաշվում)
var goalSum = 0;
for (var i = 0; i < programs.length; i++) {
  if (programs[i].status !== "draft") {
    goalSum = goalSum + programs[i].goal;
  }
}

//  Վերևի քարտերը 
show("today", "Today: " + formatDate(today()));
show("active", activePrograms().length);
show("active-sub", "of " + programs.length + " programs");
show("raised", money(totalRaised()));
show("raised-sub", percent(totalRaised(), goalSum) + "% of " + money(goalSum));
show("don", donations.length);
show("don-sub", "total " + money(totalDonated));
show("vol", volunteersWithStatus("approved").length);
show("vol-sub", pendingVolunteerCount + " pending applications");
show("ben", data.beneficiaries.length);
show("ben-sub", noProgram + " without a program");

//  Needs attention 
var attention = "";
if (pendingRequestCount > 0) {
  attention = attention + "<li><span><strong>" + pendingRequestCount + "</strong> program request(s) waiting for review</span>" + linkButton("program-requests.html", "Review") + "</li>";
}
if (pendingVolunteerCount > 0) {
  attention = attention + "<li><span><strong>" + pendingVolunteerCount + "</strong> volunteer application(s) waiting for review</span>" + linkButton("applications.html", "Review") + "</li>";
}
if (notDistributed > 0) {
  attention = attention + "<li><span><strong>" + notDistributed + "</strong> donation(s) not fully distributed</span>" + linkButton("donations.html", "Distribute") + "</li>";
}
if (noProgram > 0) {
  attention = attention + "<li><span><strong>" + noProgram + "</strong> beneficiary(ies) without a program</span>" + linkButton("beneficiaries.html", "Assign") + "</li>";
}
if (attention === "") {
  attention = "<li>Everything is up to date 🎉</li>";
}
show("attention", attention);

// Գրաֆիկ՝ վերջին 6 ամիսը 
var monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
var now = new Date();
var labels = [];
var totals = [];
for (var back = 5; back >= 0; back--) {
  var date = new Date(now.getFullYear(), now.getMonth() - back, 1);
  var key = date.getFullYear() + "-" + twoDigits(date.getMonth() + 1);   // օրինակ "2026-10"
  var monthTotal = 0;
  for (var j = 0; j < donations.length; j++) {
    if (donations[j].date.indexOf(key) === 0) {
      monthTotal = monthTotal + donations[j].amount;
    }
  }
  labels.push(monthNames[date.getMonth()]);
  totals.push(monthTotal);
}

var biggest = 1;
for (var i = 0; i < totals.length; i++) {
  if (totals[i] > biggest) {
    biggest = totals[i];
  }
}

var chart = "";
for (var i = 0; i < totals.length; i++) {
  var barHeight = Math.round(totals[i] / biggest * 140);
  if (barHeight < 2) {
    barHeight = 2;
  }
  var valueText = "";
  if (totals[i] > 0) {
    valueText = number(totals[i] / 1000) + "k";
  }
  chart = chart + '<div class="bar-col"><div class="bar-value">' + valueText + '</div><div class="bar" style="height:' + barHeight + 'px"></div><div class="bar-label">' + labels[i] + "</div></div>";
}
show("chart", chart);

//Ծրագրերի առաջընթաց 
var progress = "";
for (var i = 0; i < programs.length; i++) {
  var p = programs[i];
  if (p.status === "draft") {
    continue;
  }
  var pc = percent(raised(p.id), p.goal);
  progress = progress + '<div class="prog-row"><div class="prog-top"><a href="program.html?id=' + p.id + '">' + esc(p.name) + "</a>"
    + '<span class="muted">' + pc + "% · " + deadlineText(p) + "</span></div>" + progressBar(pc) + "</div>";
}
show("progress", progress);

// Recent activity 
var events = [];
for (var i = 0; i < donations.length; i++) {
  events.push({ date: donations[i].date, text: "💙 <strong>" + esc(donorName(donations[i])) + "</strong> donated " + money(donations[i].amount) });
}
for (var i = 0; i < data.volunteers.length; i++) {
  events.push({ date: data.volunteers[i].submittedAt, text: "📝 <strong>" + esc(fullName(data.volunteers[i])) + "</strong> applied to volunteer" });
}
for (var i = 0; i < data.programRequests.length; i++) {
  var r = data.programRequests[i];
  events.push({ date: r.submittedAt, text: "📁 <strong>" + esc(fullName(r)) + "</strong> requested program “" + esc(r.projectName) + "”" });
}
events = newestFirst(events, "date");

var feed = "";
for (var i = 0; i < events.length && i < 7; i++) {
  feed = feed + "<li><div>" + events[i].text + '<div class="muted">' + formatDate(events[i].date) + "</div></div></li>";
}
show("feed", feed);




//program.html

var program = getProgram(param("id"));
if (program === null) {
  showNotFound();
} else {
  showProgram(program);
}

// Թվով քարտ (Overview-ի վերևի շարքի համար)
function statCard(value, label) {
  return '<div class="card"><div class="stat-value">' + value + '</div><div class="stat-label">' + label + "</div></div>";
}
function showProgram(p) {
  var vols = volunteersOf(p.id);
  var bens = beneficiariesOf(p.id);
  var r = raised(p.id);
  var pc = percent(r, p.goal);

  // Այս ծրագրին գնացած բաշխումները և տարբեր նվիրատուները
  var allocs = [];
  var donors = [];
  for (var i = 0; i < data.allocations.length; i++) {
    if (data.allocations[i].programId === p.id) {
      allocs.push(data.allocations[i]);
      var d = getDonation(data.allocations[i].donationId);
      var donorKey = d.donor || "anonymous-" + d.id;
      if (donors.indexOf(donorKey) === -1) {
        donors.push(donorKey);
      }
    }
  }

  //  Վերնագիր 
  find("#title").textContent = p.name;
  find("#tags").innerHTML = statusTag(p.status) + " " + tag(p.sector, "active") + " " + tag(p.country, "active");

  // Ներդիրներ. բացվածը որոշվում է հասցեից (?tab=volunteers) 
  var tabs = [
    ["overview", "Overview"],
    ["volunteers", "Volunteers (" + vols.length + ")"],
    ["donations", "Donations (" + allocs.length + ")"],
    ["beneficiaries", "Beneficiaries (" + bens.length + ")"]
  ];
  var current = "overview";
  for (var t = 0; t < tabs.length; t++) {
    if (tabs[t][0] === param("tab")) {
      current = tabs[t][0];
    }
  }
  var tabsHtml = "";
  for (var t = 0; t < tabs.length; t++) {
    var cls = "tab";
    if (tabs[t][0] === current) {
      cls = "tab active";
    }
    tabsHtml = tabsHtml + '<a class="' + cls + '" href="program.html?id=' + p.id + "&tab=" + tabs[t][0] + '">' + tabs[t][1] + "</a>";
    find("#tab-" + tabs[t][0]).hidden = tabs[t][0] !== current;   // թաքցնում ենք մյուս ներդիրները
  }
  find("#tabs").innerHTML = tabsHtml;

  //  Overview  
  find("#description").textContent = p.description || "No description.";
  find("#facts").innerHTML = facts([["Region", p.region], ["Deadline", formatDate(p.endDate)], ["Time", deadlineText(p)]]);
  var stillNeeded = p.goal - r;
  if (stillNeeded < 0) {
    stillNeeded = 0;
  }
  find("#bar").innerHTML = progressBar(pc, pc + "% funded · " + money(stillNeeded) + " still needed");
  find("#stats").innerHTML = statCard(money(r), "Raised") + statCard(money(p.goal), "Goal")
    + statCard(donors.length, "Donors") + statCard(vols.length, "Volunteers") + statCard(bens.length, "Beneficiaries");

  var volList = '<div class="empty">No volunteers yet</div>';
  if (vols.length > 0) {
    volList = '<ul class="plain">';
    for (var i = 0; i < vols.length; i++) {
      volList = volList + "<li>" + esc(fullName(vols[i])) + ' <span class="muted">· ' + esc(roleIn(vols[i], p.id) || "—") + "</span></li>";
    }
    volList = volList + "</ul>";
  }
  find("#volList").innerHTML = volList;

  var donList = '<div class="empty">No donations yet</div>';
  if (allocs.length > 0) {
    donList = '<ul class="plain">';
    // Վերջին 4-ը, ամենանորը առաջինը
    for (var i = allocs.length - 1; i >= 0 && i >= allocs.length - 4; i--) {
      donList = donList + "<li>" + esc(donorName(getDonation(allocs[i].donationId))) + " — " + money(allocs[i].amount) + "</li>";
    }
    donList = donList + "</ul>";
  }
  find("#donList").innerHTML = donList;

  // ---------- Volunteers ----------
  find("#volTitle").textContent = "Assigned volunteers (" + vols.length + ")";
  var rows = [];
  for (var i = 0; i < vols.length; i++) {
    rows.push([esc(fullName(vols[i])), esc(vols[i].email) + '<div class="muted">' + esc(vols[i].phone) + "</div>", esc(roleIn(vols[i], p.id) || "—"), esc(vols[i].skills)]);
  }
  fillRows("vols", rows, 4);

  // ---------- Donations ----------
  find("#donTitle").textContent = "Donations to this program (" + money(r) + ")";
  rows = [];
  for (var i = 0; i < allocs.length; i++) {
    var donation = getDonation(allocs[i].donationId);
    rows.push([esc(donorName(donation)), money(allocs[i].amount), frequencyName(donation.frequency), formatDate(donation.date)]);
  }
  fillRows("dons", rows, 4);

  // ---------- Beneficiaries ----------
  find("#benTitle").textContent = "Beneficiaries (" + bens.length + ")";
  rows = [];
  for (var i = 0; i < bens.length; i++) {
    rows.push([esc(bens[i].fullName), esc(bens[i].phone), tag(bens[i].need, "active")]);
  }
  fillRows("bens", rows, 3);

  // Կամավոր և շահառու կարելի է ավելացնել միայն ակտիվ ծրագրին
  find("#addVolunteer").href = "volunteer-assign.html?program=" + p.id;
  find("#addBeneficiary").href = "beneficiary-assign.html?program=" + p.id;
  if (p.status !== "active") {
    find("#addVolunteer").hidden = true;
    find("#addBeneficiary").hidden = true;
  }
}


//programs.html
function draw() {
  var search = find("#q").value.toLowerCase();
  var status = find("#status").value;
  var sector = find("#sector").value;
  var country = find("#country").value;
  var rows = [];
  var raisedSum = 0;

  for (var i = 0; i < data.programs.length; i++) {
    var p = data.programs[i];
    if (p.name.toLowerCase().indexOf(search) === -1) { continue; }
    if (status !== "" && p.status !== status) { continue; }
    if (sector !== "" && p.sector !== sector) { continue; }
    if (country !== "" && p.country !== country) { continue; }

    var r = raised(p.id);
    var pc = percent(r, p.goal);
    raisedSum = raisedSum + r;
    rows.push([
      '<a class="strong" href="program.html?id=' + p.id + '">' + esc(p.name) + '</a><div class="muted">' + esc(p.description) + "</div>",
      statusTag(p.status),
      esc(p.sector),
      esc(p.country),
      progressBar(pc, pc + "% · " + money(r) + " of " + money(p.goal)),
      formatDate(p.endDate) + '<div class="muted">' + deadlineText(p) + "</div>",
      volunteersOf(p.id).length + ' volunteers<div class="muted">' + beneficiariesOf(p.id).length + " beneficiaries</div>"
    ]);
  }
  fillRows("rows", rows, 7);
  find("#summary").innerHTML = "<strong>" + rows.length + "</strong> programs · raised " + money(raisedSum);
}

find(".filters").oninput = draw;   // ամեն փոփոխության ժամանակ նորից նկարում ենք
draw();


//program.requests.html
function draw() {
  var search = find("#q").value.toLowerCase();
  var status = find("#status").value;
  var list = newestFirst(data.programRequests, "submittedAt");
  var rows = [];
  var pending = 0;

  for (var i = 0; i < list.length; i++) {
    var r = list[i];
    var text = (fullName(r) + " " + r.projectName).toLowerCase();
    if (text.indexOf(search) === -1) { continue; }
    if (status !== "" && r.status !== status) { continue; }

    var label = "View";
    if (r.status === "pending") {
      label = "Review";
      pending = pending + 1;
    }
    rows.push([
      "<strong>" + esc(fullName(r)) + '</strong><div class="muted">' + esc(r.email) + "</div>",
      esc(r.projectName),
      esc(r.region),
      esc(r.category),
      money(r.amount),
      formatDate(r.submittedAt),
      statusTag(r.status),
      linkButton("program-request.html?id=" + r.id, label)
    ]);
  }
  fillRows("rows", rows, 8);
  find("#summary").innerHTML = "<strong>" + rows.length + "</strong> requests · <strong>" + pending + "</strong> pending";
}

find(".filters").oninput = draw;
draw();

//program-request.html

var request = getRequest(param("id"));
if (request === null) {
  showNotFound();
} else {
  showRequest(request);
}

function showRequest(r) {
  find("#details").innerHTML = facts([
    ["Project name", r.projectName], ["Region", r.region], ["Category", r.category],
    ["Requested amount", money(r.amount)], ["Implementation period", formatDate(r.startDate) + " – " + formatDate(r.endDate)]
  ]);
  find("#problem").textContent = r.problem;
  find("#solution").textContent = r.solution;
  find("#beneficiaries").textContent = r.beneficiaries;
  find("#phases").textContent = r.phases;
  find("#risks").textContent = r.risks;
  find("#keyResults").textContent = r.keyResults;
  find("#contacts").innerHTML = facts([["First name", r.firstName], ["Surname", r.lastName], ["Email", r.email], ["Phone number", r.phone]]);
  find("#status").innerHTML = statusTag(r.status);
  find("#submitted").textContent = formatDate(r.submittedAt);

  // Արդեն որոշված հայտը նորից փոխել չի կարելի
  if (r.status !== "pending") {
    find("#actions").innerHTML = '<p class="muted">Already decided on ' + formatDate(r.decidedAt) + ".</p>";
  }

  function decide(status) {
    r.status = status;
    r.decidedAt = today();
    // Հաստատված հայտից ստեղծվում է սևագիր ծրագիր
    if (status === "approved") {
      var shortText = r.problem;
      if (shortText.length > 140) {
        shortText = shortText.slice(0, 140) + "…";
      }
      data.programs.push({ id: nextId(data.programs), name: r.projectName, description: shortText, status: "draft", sector: r.category, country: "Armenia", region: r.region, goal: r.amount, endDate: r.endDate });
    }
    saveData();
    go("program-requests.html", "Request " + status);
  }

  if (find("#approve")) {
    find("#approve").onclick = function () { decide("approved"); };
    find("#reject").onclick = function () { decide("rejected"); };
  }
}

//program-new.html

find("#form").onsubmit = function (event) {
  event.preventDefault();
  var id = nextId(data.programs);
  data.programs.push({
    id: id,
    name: find("#name").value.trim(),
    description: find("#description").value.trim(),
    status: find("#status").value,
    sector: find("#sector").value,
    country: find("#country").value,
    goal: Number(find("#goal").value),
    endDate: find("#endDate").value
  });
  saveData();
  go("program.html?id=" + id, "Program created");
};







// volunteer.html

fillSelect("program", programItems(data.programs));

function draw() {
  var search = find("#q").value.toLowerCase();
  var program = find("#program").value;
  var list = volunteersWithStatus("approved");
  var rows = [];

  for (var i = 0; i < list.length; i++) {
    var v = list[i];
    if (fullName(v).toLowerCase().indexOf(search) === -1) { continue; }
    if (program === "none" && v.programs.length > 0) { continue; }
    if (program !== "" && program !== "none" && roleIn(v, Number(program)) === null) { continue; }

    var programCell = "";
    for (var j = 0; j < v.programs.length; j++) {
      programCell = programCell + '<span class="chip">' + esc(getProgram(v.programs[j].programId).name) + " · " + esc(v.programs[j].role || "—") + "</span> ";
    }
    if (programCell === "") {
      programCell = tag("No program", "pending");
    }
    rows.push([
      "<strong>" + esc(fullName(v)) + '</strong><div class="muted">' + esc(v.area) + "</div>",
      esc(v.email) + '<div class="muted">' + esc(v.phone) + "</div>",
      esc(v.skills),
      '<span class="nowrap">' + esc(v.preferredTime) + "</span>",
      '<div class="right-shift">' + programCell + "</div>",
      '<span class="nowrap left-shift">' + formatDate(v.decidedAt) + "</span>",
      linkButton("volunteer-assign.html?volunteer=" + v.id, "Assign")
    ]);
  }
  fillRows("rows", rows, 7);
  find("#summary").innerHTML = "<strong>" + rows.length + "</strong> volunteers";
}

find(".filters").oninput = draw;
draw();

// volunteer-assign.html

var volunteerItems = [];
var approved = volunteersWithStatus("approved");
for (var i = 0; i < approved.length; i++) {
  volunteerItems.push([approved[i].id, fullName(approved[i])]);
}
fillSelect("volunteerId", volunteerItems, param("volunteer"));
fillSelect("programId", programItems(activePrograms()), param("program"));

find("#form").onsubmit = function (event) {
  event.preventDefault();
  var v = getVolunteer(find("#volunteerId").value);
  var programId = Number(find("#programId").value);
  var role = find("#role").value.trim();

  // Եթե արդեն այս ծրագրում է՝ փոխում ենք միայն դերը
  var found = false;
  for (var i = 0; i < v.programs.length; i++) {
    if (v.programs[i].programId === programId) {
      v.programs[i].role = role;
      found = true;
    }
  }
  if (!found) {
    v.programs.push({ programId: programId, role: role });
  }
  saveData();
  go("program.html?id=" + programId + "&tab=volunteers", fullName(v) + " assigned");
};


//volunteer-new.html


find("#birthDate").max = today();   // ծննդյան օրը չի կարող ապագայում լինել

find("#form").onsubmit = function (event) {
  event.preventDefault();
  data.volunteers.push({
    id: nextId(data.volunteers),
    firstName: find("#firstName").value.trim(),
    lastName: find("#lastName").value.trim(),
    birthDate: find("#birthDate").value,
    email: find("#email").value.trim(),
    phone: find("#phone").value.trim(),
    area: find("#area").value,
    preferredTime: find("#preferredTime").value,
    skills: find("#skills").value.trim(),
    motivation: find("#motivation").value.trim(),
    status: "pending",
    submittedAt: today(),
    decidedAt: null,
    programs: []
  });
  saveData();
  go("applications.html", "Application submitted");
};


//donations.html

// «none» - ոչինչ չի բաշխվել, «partial» - մասամբ, «full» - ամբողջությամբ
function distState(d) {
  var a = allocated(d.id);
  if (a === 0) { return "none"; }
  if (a < d.amount) { return "partial"; }
  return "full";
}

function draw() {
  var search = find("#q").value.toLowerCase();
  var frequency = find("#frequency").value;
  var distribution = find("#distribution").value;
  var list = newestFirst(data.donations, "date");
  var rows = [];
  var total = 0;
  var notDistributed = 0;

  for (var i = 0; i < list.length; i++) {
    var d = list[i];
    var state = distState(d);
    if (donorName(d).toLowerCase().indexOf(search) === -1) { continue; }
    if (frequency !== "" && d.frequency !== frequency) { continue; }
    if (distribution !== "" && state !== distribution) { continue; }

    total = total + d.amount;
    notDistributed = notDistributed + remaining(d);

    var stateTag = tag("Unassigned", "rejected");
    var buttonText = "Distribute";
    if (state === "partial") {
      stateTag = tag("Partially", "pending");
    } else if (state === "full") {
      stateTag = tag("Distributed", "active");
      buttonText = "View";
    }

    // Ծրագրերի անունները, որոնց գնացել է այս նվիրատվությունը
    var names = "";
    var allocs = allocationsOf(d.id);
    for (var j = 0; j < allocs.length; j++) {
      if (names !== "") { names = names + ", "; }
      names = names + esc(getProgram(allocs[j].programId).name);
    }
    if (names === "") { names = "—"; }

    var comment = "";
    if (d.comment) {
      comment = '<div class="muted">' + esc(d.comment) + "</div>";
    }
    rows.push([
      "<strong>" + esc(donorName(d)) + "</strong>" + comment,
      money(d.amount),
      frequencyName(d.frequency),
      formatDate(d.date),
      stateTag + progressBar(percent(allocated(d.id), d.amount), money(allocated(d.id)) + " of " + money(d.amount)),
      names,
      linkButton("distribute.html?id=" + d.id, buttonText)
    ]);
  }
  fillRows("rows", rows, 7);
  find("#summary").innerHTML = "<strong>" + rows.length + "</strong> donations · total " + money(total) + " · <strong>" + money(notDistributed) + "</strong> not yet distributed";
}

find(".filters").oninput = draw;
draw();

//distribute.html
var donation = getDonation(param("id"));
if (donation === null) {
  showNotFound();
} else {
  showDonation(donation);
}

function showDonation(d) {
  var left = remaining(d);
  var pc = percent(allocated(d.id), d.amount);
  find("#facts").innerHTML = facts([
    ["Donor", donorName(d)], ["Amount", money(d.amount)], ["Distributed", money(allocated(d.id))],
    ["Not yet distributed", money(left)], ["Date", formatDate(d.date)]
  ]);
  find("#bar").innerHTML = progressBar(pc, pc + "% distributed");

  var rows = [];
  var allocs = allocationsOf(d.id);
  for (var i = 0; i < allocs.length; i++) {
    rows.push(['<a href="program.html?id=' + allocs[i].programId + '">' + esc(getProgram(allocs[i].programId).name) + "</a>", money(allocs[i].amount)]);
  }
  fillRows("history", rows, 2);

  fillSelect("programId", programItems(activePrograms()));
  find("#amount").value = left;
  find("#amount").max = left;

  // Ամբողջությամբ բաշխված նվիրատվության ձևը թաքցնում ենք
  if (left <= 0) {
    find("#form").hidden = true;
  }

  find("#form").onsubmit = function (event) {
    event.preventDefault();
    var programId = Number(find("#programId").value);
    var amount = Number(find("#amount").value);

    if (amount > remaining(d)) {
      showError("Amount is more than what is left (" + money(remaining(d)) + ").");
      return;
    }

    // Եթե այս ծրագրին արդեն բաշխել ենք՝ գումարը ավելացնում ենք նույն տողին
    var found = false;
    for (var j = 0; j < data.allocations.length; j++) {
      if (data.allocations[j].donationId === d.id && data.allocations[j].programId === programId) {
        data.allocations[j].amount = data.allocations[j].amount + amount;
        found = true;
      }
    }
    if (!found) {
      data.allocations.push({ id: nextId(data.allocations), donationId: d.id, programId: programId, amount: amount });
    }
    saveData();
    go("distribute.html?id=" + d.id, money(amount) + " allocated to " + getProgram(programId).name);
  };
}


//beneficiaries.html

function draw() {
  var search = find("#q").value.toLowerCase();
  var need = find("#need").value;
  var assigned = find("#assigned").value;
  var rows = [];
  var unassigned = 0;

  for (var i = 0; i < data.beneficiaries.length; i++) {
    var b = data.beneficiaries[i];
    if (b.fullName.toLowerCase().indexOf(search) === -1) { continue; }
    if (need !== "" && b.need !== need) { continue; }
    if (assigned === "yes" && !b.programId) { continue; }
    if (assigned === "no" && b.programId) { continue; }

    var programCell = tag("Unassigned", "pending");
    var buttonText = "Assign";
    if (b.programId) {
      programCell = '<a href="program.html?id=' + b.programId + '">' + esc(getProgram(b.programId).name) + "</a>";
      buttonText = "Change";
    } else {
      unassigned = unassigned + 1;
    }
    var notes = "";
    if (b.notes) {
      notes = '<div class="muted">' + esc(b.notes) + "</div>";
    }
    rows.push(["<strong>" + esc(b.fullName) + "</strong>" + notes, esc(b.phone), tag(b.need, "active"), programCell, linkButton("beneficiary-assign.html?beneficiary=" + b.id, buttonText)]);
  }
  fillRows("rows", rows, 5);
  find("#summary").innerHTML = "<strong>" + rows.length + "</strong> beneficiaries · <strong>" + unassigned + "</strong> unassigned";
}

find(".filters").oninput = draw;
draw();

//beneficiary-assign.html

var beneficiaryItems = [];
for (var i = 0; i < data.beneficiaries.length; i++) {
  beneficiaryItems.push([data.beneficiaries[i].id, data.beneficiaries[i].fullName]);
}
fillSelect("beneficiaryId", beneficiaryItems, param("beneficiary"));
fillSelect("programId", programItems(activePrograms()), param("program"));

find("#form").onsubmit = function (event) {
  event.preventDefault();
  var b = getBeneficiary(find("#beneficiaryId").value);
  b.programId = Number(find("#programId").value);
  saveData();
  go("beneficiaries.html", b.fullName + " assigned");
};

//beneficiary-new.html

fillSelect("programId", programItems(activePrograms()));

find("#form").onsubmit = function (event) {
  event.preventDefault();
  data.beneficiaries.push({
    id: nextId(data.beneficiaries),
    fullName: find("#fullName").value.trim(),
    phone: find("#phone").value.trim(),
    need: find("#need").value,
    notes: find("#notes").value.trim(),
    programId: Number(find("#programId").value) || null
  });
  saveData();
  go("beneficiaries.html", "Beneficiary registered");
};

//applications.html
function draw() {
  var status = find("#status").value;
  var list = newestFirst(data.volunteers, "submittedAt");
  var rows = [];
  var pending = 0;

  for (var i = 0; i < list.length; i++) {
    var v = list[i];
    if (status !== "" && v.status !== status) { continue; }
    var label = "View";
    if (v.status === "pending") {
      label = "Review";
      pending = pending + 1;
    }
    rows.push(["<strong>" + esc(fullName(v)) + "</strong>", esc(v.email), esc(v.area), formatDate(v.submittedAt), statusTag(v.status), formatDate(v.decidedAt), linkButton("application.html?id=" + v.id, label)]);
  }
  fillRows("rows", rows, 7);
  find("#summary").innerHTML = "<strong>" + rows.length + "</strong> applications · <strong>" + pending + "</strong> pending";
}

find(".filters").oninput = draw;
draw();

//application.html

var volunteer = getVolunteer(param("id"));
if (volunteer === null) {
  showNotFound();
} else {
  showApplication(volunteer);
}

function showApplication(v) {
  find("#personal").innerHTML = facts([["First name", v.firstName], ["Last name", v.lastName], ["Date of birth", formatDate(v.birthDate)]]);
  find("#contacts").innerHTML = facts([["Email", v.email], ["Phone number", v.phone]]);
  find("#part").innerHTML = facts([["Area of interest", v.area], ["Skills", v.skills], ["Preferred time", v.preferredTime], ["Motivation", v.motivation]]);
  find("#status").innerHTML = statusTag(v.status);
  find("#submitted").textContent = formatDate(v.submittedAt);

  if (v.status !== "pending") {
    find("#actions").innerHTML = '<p class="muted">Already decided on ' + formatDate(v.decidedAt) + ".</p>";
  }

  function decide(status) {
    v.status = status;
    v.decidedAt = today();
    saveData();
    go("applications.html", "Application " + status);
  }

  if (find("#approve")) {
    find("#approve").onclick = function () { decide("approved"); };
    find("#reject").onclick = function () { decide("rejected"); };
  }
}