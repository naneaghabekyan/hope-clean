// Տվյալները պահվում են բրաուզերի localStorage-ում։

//  1. Սկզբնական  տվյալներ 

var SEED = {
  programs: [
    { id: 1, name: "Winter Aid", description: "Warm clothes and fuel for families", status: "active", sector: "Social", country: "Armenia", goal: 5000000, endDate: "2026-12-31" },
    { id: 2, name: "School Backpacks", description: "Backpacks and stationery for children", status: "active", sector: "Education", country: "Armenia", goal: 2000000, endDate: "2026-09-01" },
    { id: 3, name: "Medical Aid", description: "Medicine and medical examinations", status: "completed", sector: "Health", country: "Armenia", goal: 1200000, endDate: "2026-06-30" },
    { id: 4, name: "Community Kitchen", description: "Hot meals for families in need", status: "draft", sector: "Social", country: "Armenia", goal: 1500000, endDate: "2027-03-01" }
  ],
  beneficiaries: [
    { id: 1, fullName: "Ani Sargsyan", phone: "+374 91 000 001", need: "Food", notes: "", programId: 1 },
    { id: 2, fullName: "Gevorg Hakobyan", phone: "+374 93 000 002", need: "Clothing", notes: "", programId: 1 },
    { id: 3, fullName: "Mariam Ghazaryan", phone: "+374 94 000 003", need: "Medicine", notes: "", programId: null }
  ],
  // Կամավորների հայտերը և կամավորները նույն ցուցակում
  //    status: pending → approved / rejected  
  volunteers: [
    { id: 1, firstName: "Aram", lastName: "Petrosyan", birthDate: "1998-02-11", email: "aram.p@example.com", phone: "+374 77 000 011", area: "Delivery and logistics", skills: "Driver's license", preferredTime: "Weekends", motivation: "I want to help families in my city.", status: "approved", submittedAt: "2026-09-01", decidedAt: "2026-09-03", programs: [{ programId: 1, role: "Delivery" }] },
    { id: 2, firstName: "Lusine", lastName: "Mkrtchyan", birthDate: "1995-07-22", email: "lusine.m@example.com", phone: "+374 98 000 012", area: "Coordination", skills: "Armenian, English, Russian", preferredTime: "Weekday evenings", motivation: "I have coordination experience and free evenings.", status: "approved", submittedAt: "2026-09-05", decidedAt: "2026-09-06", programs: [{ programId: 1, role: "Coordination" }, { programId: 2, role: "Logistics" }] },
    { id: 3, firstName: "Tigran", lastName: "Sargsyan", birthDate: "2000-01-30", email: "tigran.s@example.com", phone: "+374 55 000 013", area: "Photography and social media", skills: "Photography", preferredTime: "Weekday mornings", motivation: "I can help with photos and posts.", status: "approved", submittedAt: "2026-10-10", decidedAt: "2026-10-12", programs: [] },
    { id: 4, firstName: "Anna", lastName: "Hovhannisyan", birthDate: "2001-05-14", email: "anna.h@example.com", phone: "+374 93 000 021", area: "Delivery and logistics", skills: "Driver's license, Armenian", preferredTime: "Weekends", motivation: "I would like to help families in need during the winter.", status: "approved", submittedAt: "2026-10-17", decidedAt: "2026-10-18", programs: [] },
    { id: 5, firstName: "David", lastName: "Avetisyan", birthDate: "2001-05-14", email: "david.a@example.com", phone: "+374 55 000 021", area: "Delivery and logistics", skills: "Driver's license, Armenian, English, Russian", preferredTime: "Weekends, evenings", motivation: "I would like to help families in need during the winter and contribute my free time to the community.", status: "pending", submittedAt: "2026-10-20", decidedAt: null, programs: [] },
    { id: 6, firstName: "Sona", lastName: "Hovsepyan", birthDate: "1999-09-09", email: "sona.h@example.com", phone: "+374 94 000 031", area: "Education support", skills: "Teaching, English", preferredTime: "Weekday afternoons", motivation: "I am a student teacher and want to support school programs.", status: "pending", submittedAt: "2026-10-22", decidedAt: null, programs: [] },
    { id: 7, firstName: "Mane", lastName: "Karapetyan", birthDate: "2001-05-14", email: "mane.k@example.com", phone: "+374 94 000 023", area: "Delivery and logistics", skills: "Armenian", preferredTime: "Weekends", motivation: "I want to help.", status: "rejected", submittedAt: "2026-10-11", decidedAt: "2026-10-13", programs: [] }
  ],
  donations: [
    { id: 1, donor: "Karen Martirosyan", amount: 150000, frequency: "one_time", date: "2026-10-02", comment: "" },
    { id: 2, donor: "Abraham Sargsyan", amount: 50000, frequency: "monthly", date: "2026-10-08", comment: "" },
    { id: 3, donor: "Nare Grigoryan", amount: 300000, frequency: "one_time", date: "2026-10-11", comment: "For school children" },
    { id: 4, donor: "Davit Hakobyan", amount: 200000, frequency: "monthly", date: "2026-09-15", comment: "" },
    { id: 5, donor: "Healthcare Fund", amount: 1200000, frequency: "one_time", date: "2026-05-20", comment: "" }
  ],
  //Ծրագրի ստեղծման հայտեր (Program requests). status: pending → approved / rejected 
  programRequests: [
    {"id": 1, "projectName": "Digital Classrooms", "region": "Lori", "category": "Education", "problem": "Several village schools in Lori have no working computers, so pupils finish school without basic digital skills and have fewer chances to continue their education or find work.", "amount": 2400000, "startDate": "2027-02-01", "endDate": "2027-08-31", "solution": "We will equip two village schools with refurbished computers and a reliable internet connection, train local teachers and run weekly digital skills clubs for pupils.", "beneficiaries": "The project is for pupils aged 10 to 17 in two village schools in Lori, around 160 children, as well as 14 teachers who will receive practical training and materials.", "phases": "Phase 1: needs assessment and purchase of equipment. Phase 2: installation and teacher training. Phase 3: weekly clubs for pupils and a final report with measured results.", "risks": "Equipment delivery may be delayed, internet quality in remote villages may be unstable, and trained teachers may leave. We will plan reserve time and train extra staff.", "keyResults": "At least 30 working computers installed, 14 teachers trained, 120 pupils attending clubs regularly, and 80 percent of them completing a basic digital skills test.", "firstName": "Narek", "lastName": "Simonyan", "email": "narek.s@example.com", "phone": "+374 91 000 041", "status": "pending", "submittedAt": "2026-11-28", "decidedAt": null},
    {"id": 2, "projectName": "Warm Homes", "region": "Shirak", "category": "Social", "problem": "Many families in Shirak spend the cold winter in poorly insulated homes and cannot afford enough fuel, which leads to illness among children and elderly family members.", "amount": 1800000, "startDate": "2026-12-15", "endDate": "2027-03-15", "solution": "We will insulate windows and doors, provide efficient heaters and deliver fuel to the most vulnerable families, selected together with the local community administration.", "beneficiaries": "The target group is 35 low-income families in Shirak, especially households with small children, elderly people or members with disabilities who need a warm home.", "phases": "Phase 1: selection of families and home visits. Phase 2: purchase of materials and heaters. Phase 3: installation, fuel delivery and follow-up visits during the winter.", "risks": "Prices of fuel and materials may rise, roads may be closed because of snow, and the number of families in need may be higher than planned. We keep a small reserve.", "keyResults": "35 homes insulated, 35 families supplied with heaters and fuel, indoor temperature raised to a comfortable level, and fewer reported cold related illnesses.", "firstName": "Elen", "lastName": "Vardanyan", "email": "elen.v@example.com", "phone": "+374 93 000 042", "status": "pending", "submittedAt": "2026-12-02", "decidedAt": null}
  ],
  //  Բաշխումներ որ նվիրատվության որ մասը որ ծրագրին է գնացել
  //    Մեկ նվիրատվությունը կարող է ունենալ մի քանի տող (մասնակի բաշխում)
  allocations: [
    { id: 1, donationId: 1, programId: 1, amount: 150000 },
    { id: 2, donationId: 4, programId: 1, amount: 200000 },
    { id: 3, donationId: 3, programId: 2, amount: 300000 },
    { id: 4, donationId: 5, programId: 3, amount: 1200000 }
  ]
};



//  2. Պահպանում

var STORAGE_KEY = "hope-admin-demo-v2";
var data = null;   // ընթացիկ տվյալները (բոլոր ցուցակները)

// Տվյալների պատճեն, որ բնօրինակը չփոխվի
function copy(x) {
  return JSON.parse(JSON.stringify(x));
}

// Բեռնում է պահված տվյալները, իսկ եթե չկան՝ վերցնում է SEED-ը
function loadData() {
  var saved = null;
  try {
    saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
  } catch (e) {
    saved = null;
  }
  if (saved) {
    data = saved;
  } else {
    data = copy(SEED);
  }
}

function saveData() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    // localStorage-ը անհասանելի է, ոչինչ չենք անում
  }
}

// Նոր id՝ ամենամեծ id + 1
function nextId(list) {
  var max = 0;
  for (var i = 0; i < list.length; i++) {
    if (list[i].id > max) {
      max = list[i].id;
    }
  }
  return max + 1;
}


// 3. Հարցումներ 
// Հավաքված գումարը չի պահվում ծրագրի մեջ, այլ ամեն անգամ հաշվվում է բաշխումներից։
// Այդպես թվերը երբեք չեն անհամապատասխանի

// Գտնում է գրառումը ըստ id-ի (կամ վերադարձնում null)
function findById(list, id) {
  for (var i = 0; i < list.length; i++) {
    if (list[i].id === Number(id)) {
      return list[i];
    }
  }
  return null;
}

function getProgram(id) {
  return findById(data.programs, id);
}
function getBeneficiary(id) {
  return findById(data.beneficiaries, id);
}
function getVolunteer(id) {
  return findById(data.volunteers, id);
}
function getDonation(id) {
  return findById(data.donations, id);
}
function getRequest(id) {
  return findById(data.programRequests, id);
}

function fullName(person) {
  return person.firstName + " " + person.lastName;
}

// Ցուցակի բոլոր amount-ների գումարը
function sumAmounts(list) {
  var total = 0;
  for (var i = 0; i < list.length; i++) {
    total = total + list[i].amount;
  }
  return total;
}

// Ծրագրի հավաքած գումարը
function raised(programId) {
  var total = 0;
  for (var i = 0; i < data.allocations.length; i++) {
    if (data.allocations[i].programId === programId) {
      total = total + data.allocations[i].amount;
    }
  }
  return total;
}

function totalRaised() {
  return sumAmounts(data.allocations);
}

// Նվիրատվության բոլոր բաշխումները
function allocationsOf(donationId) {
  var list = [];
  for (var i = 0; i < data.allocations.length; i++) {
    if (data.allocations[i].donationId === donationId) {
      list.push(data.allocations[i]);
    }
  }
  return list;
}

// Նվիրատվությունից արդեն բաշխված գումարը
function allocated(donationId) {
  return sumAmounts(allocationsOf(donationId));
}

// Դեռ չբաշխված մնացորդը
function remaining(donation) {
  return donation.amount - allocated(donation.id);
}

// Կամավորի դերը ծրագրում (կամ null, եթե ծրագրում չէ)
function roleIn(volunteer, programId) {
  for (var i = 0; i < volunteer.programs.length; i++) {
    if (volunteer.programs[i].programId === programId) {
      return volunteer.programs[i].role;
    }
  }
  return null;
}

function activePrograms() {
  var list = [];
  for (var i = 0; i < data.programs.length; i++) {
    if (data.programs[i].status === "active") {
      list.push(data.programs[i]);
    }
  }
  return list;
}

// Կամավորներ ըստ կարգավիճակի (pending, approved, rejected)
function volunteersWithStatus(status) {
  var list = [];
  for (var i = 0; i < data.volunteers.length; i++) {
    if (data.volunteers[i].status === status) {
      list.push(data.volunteers[i]);
    }
  }
  return list;
}

function pendingRequests() {
  var list = [];
  for (var i = 0; i < data.programRequests.length; i++) {
    if (data.programRequests[i].status === "pending") {
      list.push(data.programRequests[i]);
    }
  }
  return list;
}

// Ծրագրի հաստատված կամավորները
function volunteersOf(programId) {
  var list = [];
  var approved = volunteersWithStatus("approved");
  for (var i = 0; i < approved.length; i++) {
    if (roleIn(approved[i], programId) !== null) {
      list.push(approved[i]);
    }
  }
  return list;
}

function beneficiariesOf(programId) {
  var list = [];
  for (var i = 0; i < data.beneficiaries.length; i++) {
    if (data.beneficiaries[i].programId === programId) {
      list.push(data.beneficiaries[i]);
    }
  }
  return list;
}

function unassignedBeneficiaries() {
  var list = [];
  for (var i = 0; i < data.beneficiaries.length; i++) {
    if (!data.beneficiaries[i].programId) {
      list.push(data.beneficiaries[i]);
    }
  }
  return list;
}

function undistributedDonations() {
  var list = [];
  for (var i = 0; i < data.donations.length; i++) {
    if (remaining(data.donations[i]) > 0) {
      list.push(data.donations[i]);
    }
  }
  return list;
}
