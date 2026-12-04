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


const profileTab = document.querySelectorAll(".profile-tab");

profileTab.forEach(link => {
    link.addEventListener("click", function() {

        // Հեռացնում ենք active դասը բոլոր հղումներից
        profileTab.forEach(item => {
            item.classList.remove("active");
        });

        // Ավելացնում ենք active դասը սեղմված հղմանը
        this.classList.add("active");
    });
});



//օրացույց

// Գտնում ենք օրացույցի HTML տարրերը
const calendarMonth = document.getElementById("calendar-month");
const calendarGrid = document.getElementById("calendar-grid");

console.log("calendarMonth:", calendarMonth);
console.log("calendarGrid:", calendarGrid);

// Պահում ենք ցուցադրվող տարին և ամիսը
let currentDate = new Date(2026, 11, 1);

// Ամսվա անունների ցանկ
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

        // Ստուգում ենք՝ արդյոք սա այսօրվա ամսաթիվն է
        const today = new Date();

        if (
            day === today.getDate() &&
            month === today.getMonth() &&
            year === today.getFullYear()
        ) {
            dayElement.classList.add("today");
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

// Ստեղծում ենք օրացույցը
renderCalendar();