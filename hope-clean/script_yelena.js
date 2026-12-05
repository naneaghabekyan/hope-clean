//մուտքի էջ
function loginPage() {

    const form = document.querySelector(".login-form");
    const emailInput = document.querySelector("#email");
    const passwordInput = document.querySelector("#password");

    form.addEventListener("submit", function(event) {
        event.preventDefault();

        const email = emailInput.value.trim();
        const password = passwordInput.value.trim();

        if (email === "" || password === "") {
            alert("Please fill in all fields.");
            return;
        }

        //մեյլի ստուգում
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const phonePattern = /^\+?[0-9]{8,15}$/;

        if (!emailPattern.test(email) && !phonePattern.test(email)) {
        alert("Please enter a valid email address or phone number.");
        return;
        }
        //պառոլի ստուգում
        const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
        if (!passwordPattern.test(password)) {
            alert("Password must contain at least 8 characters, one uppercase letter, one lowercase letter, and one number.");
            return;
        }

        alert("Login successful!");
        window.location.href = "profile.html";
    });
    
}

// Ստուգում ենք՝ արդյոք բացված է մուտքի էջը
if (document.body.dataset.page === "login") {
    loginPage();
}




const sidebarLinks = document.querySelectorAll(".sidebar-link");

sidebarLinks.forEach(link => {
    link.addEventListener("click", function() {

        // Հեռացնում ենք active դասը բոլոր հղումներից
        sidebarLinks.forEach(item => {
            item.classList.remove("active");
        });

        // Ավելացնում ենք active դասը սեղմված հղմանը
        this.classList.add("active");
    });
});


// const profileTab = document.querySelectorAll(".profile-tab");

// profileTab.forEach(link => {
//     link.addEventListener("click", function() {

//         // Հեռացնում ենք active դասը բոլոր հղումներից
//         profileTab.forEach(item => {
//             item.classList.remove("active");
//         });

//         // Ավելացնում ենք active դասը սեղմված հղմանը
//         this.classList.add("active");
//     });
// });



//օրացույց

//զանգված իվենթների համար, որ հետո ավելացնեմ օրացույցում
const volunteerEvents = [
    {
        date: "2026-12-05",
        title: "Tree Planting",
        description: "Plant trees in Dilijan",
        time: "10:00 AM - 13:00 PM"
    },
    {
        date: "2026-12-12",
        title: "Food Distribution",
        description: "Help distribute food to families",
        time: "12:00 PM - 15:00 PM"
    },
    {
        date: "2026-12-20",
        title: "Community Cleanup",
        description: "Clean up the local park",
        time: "09:00 AM - 12:00 PM"
    }
];

// Գտնում ենք օրացույցի HTML տարրերը
const calendarMonth = document.getElementById("calendar-month");
const calendarGrid = document.getElementById("calendar-grid");

console.log("calendarMonth:", calendarMonth);
console.log("calendarGrid:", calendarGrid);

let currentDate = new Date(2026, 11, 1);

const monthNames = [
    "January", "February", "March", "April",
    "May", "June", "July", "August",
    "September", "October", "November", "December"
];

// Օրացույցի ստեղծման ֆունկցիա
function renderCalendar() {

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    // Ցուցադրում ենք ամսվա անունը և տարին
    calendarMonth.textContent = `${monthNames[month]} ${year}`;

    // Հաշվում ենք ամսվա առաջին օրվա շաբաթվա օրը
    let firstDay = new Date(year, month, 1).getDay();

    // JavaScript-ում կիրակին 0 է, երկուշաբթին՝ 1
    // Փոխում ենք այնպես, որ երկուշաբթին լինի առաջինը
    firstDay = (firstDay + 6) % 7;

    // Հաշվում ենք ամսվա օրերի քանակը
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    // Մաքրում ենք նախորդ ամսվա օրերը՝ պահպանելով շաբաթվա անվանումները
    calendarGrid.innerHTML = `
        <span>Mon</span>
        <span>Tue</span>
        <span>Wed</span>
        <span>Thu</span>
        <span>Fri</span>
        <span>Sat</span>
        <span>Sun</span>
    `;

    // Ավելացնում ենք դատարկ վանդակները
    for (let i = 0; i < firstDay; i++) {
        const emptyDay = document.createElement("span");
        emptyDay.classList.add("empty-day");
        calendarGrid.appendChild(emptyDay);
    }

    // Ստեղծում ենք ամսվա բոլոր օրերը
    for (let day = 1; day <= daysInMonth; day++) {
    const dayElement = document.createElement("span");
    dayElement.textContent = day;

    const today = new Date();

    // Ստուգում ենք՝ արդյոք այս օրն այսօր է
    if (
        day === today.getDate() &&
        month === today.getMonth() &&
        year === today.getFullYear()
    ) {
        dayElement.classList.add("today");
    }

    // Կազմում ենք ընթացիկ օրվա ամսաթիվը
    const currentDay = 
        `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

    // Ստուգում ենք՝ արդյոք այս օրը միջոցառում կա
    const event = volunteerEvents.find(event => event.date === currentDay);

    if (event) {
        dayElement.classList.add("event-day");

        dayElement.title =
            `${event.title}\n${event.description}\nTime: ${event.time}`;
    }

    calendarGrid.appendChild(dayElement);
}
}

// Նախորդ ամիս
function previousMonth() {
    currentDate.setMonth(currentDate.getMonth() - 1);
    renderCalendar();
}

// Հաջորդ ամիս
function nextMonth() {
    currentDate.setMonth(currentDate.getMonth() + 1);
    renderCalendar();
}

// Այսօրվա ամսաթիվ
function goToToday() {
    const today = new Date();
    currentDate = new Date(today.getFullYear(), today.getMonth(), 1);
    renderCalendar();
}

if (calendarMonth && calendarGrid) {
    renderCalendar();
}





//նավիգացիան որ ամեն բաժին անցնելուց ցուցադրի միայն տվյալ բաժնի դաշտերը

const profileTabs = document.querySelectorAll(".profile-tab");
const profileContents = document.querySelectorAll(".profile-content");


profileTabs.forEach(tab => {
    tab.addEventListener("click", function(event) {
        event.preventDefault();

        const selectedTab = this.dataset.tab;
        const selectedContent = document.getElementById(
            selectedTab + "-content"
        );


        profileTabs.forEach(item => {
            item.classList.remove("active");
        });

        profileContents.forEach(content => {
            content.classList.remove("active");
        });

        this.classList.add("active");

        if (selectedContent) {
            selectedContent.classList.add("active");
        }
    });
});