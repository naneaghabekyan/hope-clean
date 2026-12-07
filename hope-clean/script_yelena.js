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
        window.location.href = "profile.html";
    });
    
}

// Ստուգում ենք՝ արդյոք բացված է մուտքի էջը
if (document.body.dataset.page === "login") {
    loginPage();
}


//koxqi yntracanky
const sidebarLinks = document.querySelectorAll(".sidebar-link");

sidebarLinks.forEach(link => {
    link.addEventListener("click", function(event) {

        if (this.dataset.section === "messages") {
            event.preventDefault();

            const profileContents = document.querySelectorAll(".profile-content");
            const messagesContent = document.getElementById("messages-content");

            profileContents.forEach(content => {
                content.classList.remove("active");
            });

            if (messagesContent) {
                messagesContent.classList.add("active");
            }
        }

        sidebarLinks.forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");
    });
});



const conversations = {
    mariam: {
        name: "Mariam Grigoryan",
        role: "Volunteer Coordinator",
        avatar: "M",
        messages: [
            { text: "Hello Anna! How are you?", type: "received", time: "10:25" },
            { text: "Hi Mariam! I'm doing great, thank you.", type: "sent", time: "10:27" },
            { text: "Are you available for the next volunteering event?", type: "received", time: "10:30" }
        ]
    },

    david: {
        name: "David Petrosyan",
        role: "Volunteer",
        avatar: "D",
        messages: [
            { text: "See you at the event!", type: "received", time: "Yesterday" }
        ]
    },

    team: {
        name: "Volunteer Team",
        role: "Group conversation",
        avatar: "V",
        messages: [
            { text: "The next event is on Saturday.", type: "received", time: "Nov 28" }
        ]
    }
};

const conversationItems = document.querySelectorAll(".conversation-item");
const chatName = document.getElementById("chat-name");
const chatRole = document.getElementById("chat-role");
const chatAvatar = document.getElementById("chat-avatar");

let activeChat = "mariam";

function openConversation(chatId) {
    const conversation = conversations[chatId];

    if (!conversation) return;

    activeChat = chatId;

    chatName.textContent = conversation.name;
    chatRole.textContent = conversation.role;
    chatAvatar.textContent = conversation.avatar;

    conversationItems.forEach(item => {
        item.classList.remove("active");

        if (item.dataset.chat === chatId) {
            item.classList.add("active");
        }
    });

    chatMessages.innerHTML = "";

    conversation.messages.forEach(message => {
        const messageElement = document.createElement("div");
        messageElement.classList.add("message", message.type);

        const bubble = document.createElement("div");
        bubble.classList.add("message-bubble");
        bubble.textContent = message.text;

        const time = document.createElement("span");
        time.classList.add("message-time");
        time.textContent = message.time;

        messageElement.appendChild(bubble);
        messageElement.appendChild(time);

        chatMessages.appendChild(messageElement);
    });
}

conversationItems.forEach(item => {
    item.addEventListener("click", function() {
        openConversation(this.dataset.chat);
    });
});


const messageForm = document.getElementById("message-form");
const messageInput = document.getElementById("message-input");
const chatMessages = document.querySelector(".chat-messages");

if (messageForm && messageInput && chatMessages) {
    messageForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const messageText = messageInput.value.trim();

        if (messageText === "") {
            return;
        }

        
        const message = document.createElement("div");
        message.classList.add("message", "sent");

        const bubble = document.createElement("div");
        bubble.classList.add("message-bubble");
        bubble.textContent = messageText;

        const time = document.createElement("span");
        time.classList.add("message-time");

        const now = new Date();
        time.textContent = now.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit"
        });

        message.appendChild(bubble);
        message.appendChild(time);

        chatMessages.appendChild(message);

        const conversationPreview = document.querySelector(
            ".conversation-item.active .conversation-preview"
        );

        if (conversationPreview) {
            conversationPreview.textContent = "You: " + messageText;
        }

        const conversationTime = document.querySelector(
            ".conversation-item.active .conversation-time"
        );

        if (conversationTime) {
            conversationTime.textContent = time.textContent;
        }

        messageInput.value = "";

        // սքռոլա անում
        chatMessages.scrollTop = chatMessages.scrollHeight;
    });
}


//օրացույց
const volunteerEvents = [
    {
        date: "2026-12-22",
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


const calendarMonth = document.getElementById("calendar-month");
const calendarGrid = document.getElementById("calendar-grid");

let currentDate = new Date(2026, 11, 1);

const monthNames = [
    "January", "February", "March", "April",
    "May", "June", "July", "August",
    "September", "October", "November", "December"
];


function renderCalendar() {

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    calendarMonth.textContent = `${monthNames[month]} ${year}`;

    let firstDay = new Date(year, month, 1).getDay();

    //կիրակին 0 է, երկուշաբթին՝ 1 դրա համաար Փոխում ենք այնպես, որ երկուշաբթին լինի առաջինը
    firstDay = (firstDay + 6) % 7;
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    calendarGrid.innerHTML = `
        <span>Mon</span>
        <span>Tue</span>
        <span>Wed</span>
        <span>Thu</span>
        <span>Fri</span>
        <span>Sat</span>
        <span>Sun</span>
    `;

    
    for (let i = 0; i < firstDay; i++) {
        const emptyDay = document.createElement("span");
        emptyDay.classList.add("empty-day");
        calendarGrid.appendChild(emptyDay);
    }

    for (let day = 1; day <= daysInMonth; day++) {
    const dayElement = document.createElement("span");
    dayElement.textContent = day;

    const today = new Date();

    if (
        day === today.getDate() &&
        month === today.getMonth() &&
        year === today.getFullYear()
    ) {
        dayElement.classList.add("today");
    }

    const currentDay = 
        `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

    
    const event = volunteerEvents.find(event => event.date === currentDay);

    if (event) {
        dayElement.classList.add("event-day");

        dayElement.title =
            `${event.title}\n${event.description}\nTime: ${event.time}`;
    }

    calendarGrid.appendChild(dayElement);
}
}

function previousMonth() {
    currentDate.setMonth(currentDate.getMonth() - 1);
    renderCalendar();
}

function nextMonth() {
    currentDate.setMonth(currentDate.getMonth() + 1);
    renderCalendar();
}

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


//hayti hastatman hama8 bacvwx patwuhan
const applicationForm = document.querySelector(".volunteer-application-form");

if (applicationForm) {
    const successModal = document.getElementById("successModal");
    const successCloseBtn = document.getElementById("successCloseBtn");

    applicationForm.addEventListener("submit", function(event) {
        event.preventDefault();

        successModal.classList.add("show");
    });

    successCloseBtn.addEventListener("click", function() {
        successModal.classList.remove("show");
        applicationForm.reset();
    });
}




// Կատեգորիաների ֆիլտրում

const categoryButtons = document.querySelectorAll(".category-btn");
const opportunityCards = document.querySelectorAll(".opportunity-card");

categoryButtons.forEach(button => {
    button.addEventListener("click", function() {
        const selectedCategory = this.dataset.category;
        categoryButtons.forEach(btn => {
            btn.classList.remove("active");
        });
        this.classList.add("active");
        opportunityCards.forEach(card => {
            const cardCategory = card.dataset.category;
            if (
                selectedCategory === "all" ||
                selectedCategory === cardCategory
            ) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }

        });

    });
});


// կամավորական աշխատանքի մանրամասների դիտման էջի համար
const opportunityButtons = document.querySelectorAll(".opportunity-btn");

opportunityButtons.forEach(button => {
    button.addEventListener("click", function () {
        const opportunityId = this.dataset.id;

        window.location.href = `opportunity-details.html?id=${opportunityId}`;
    });
});




const opportunities = {
    "plant-dilijan": {
        title: "Plant a Greener Dilijan",
        category: "Environment",
        shortDescription: "Plant native trees and help care for shared green spaces with local residents.",
        location: "Dilijan, Tavush, Armenia",
        date: "8 Nov 2026",
        image: "images/plant-dilijan.jpg",
        registered: 28,
        required: 40,

        fullDescription: "This project brings volunteers and local residents together to plant native trees and care for the green spaces they share. Our goal is to support a greener Dilijan while encouraging a lasting connection to the local environment.",

        extraTitle: "Why native trees matter",
        extraDescription: "Native trees can support local wildlife, help protect soil and create healthier shared spaces as they grow. Thoughtful planting and ongoing care are both part of making a meaningful difference.",

        tasksTitle: "How you’ll help",
        tasks: [
            {
                title: "Prepare the planting area",
                description: "Help clear small debris and prepare soil, following the team’s guidance."
            },
            {
                title: "Plant and water native trees",
                description: "Work alongside local residents to position saplings and give them a careful start."
            },
            {
                title: "Care for shared green spaces",
                description: "Help tidy the site and learn how young trees can be supported after planting."
            }
        ],

        preparation: [
            {
                title: "Taking part",
                description: "Be ready for outdoor teamwork and light physical tasks on uneven ground. Follow the team’s safety guidance. Let us know about any access or support needs when you register."
            },
            {
                title: "What to bring",
                description: "Wear sturdy closed-toe shoes and comfortable layers for November weather. Bring a refillable water bottle, a rain jacket and gardening gloves if you have them."
            },
            {
                title: "Before you set off",
                description: "The meeting point, start time and practical instructions will be shared after registration. Please wait for the team’s confirmation before making travel plans."
            }
        ]
    },


    "after-school-gyumri": {
        title: "After-school Learning in Gyumri",
        category: "Education",
        shortDescription: "Help children with their studies and support their educational development.",
        location: "Gyumri, Shirak, Armenia",
        date: "7-28 Nov 2026",
        image: "images/education.jpg",
        registered: 18,
        required: 30,

        fullDescription: "This project creates a supportive learning environment for children who need extra help with their school subjects. Volunteers will work with students, encourage curiosity and help them build confidence in their learning abilities.",

        extraTitle: "Every child deserves a chance to learn",
        extraDescription: "Access to educational support can help children overcome learning difficulties and discover their strengths. By sharing your knowledge and patience, you can help create new opportunities for young learners.",

        tasksTitle: "How you'll help",
        tasks: [
            {
                title: "Support school subjects",
                description: "Help children understand their homework and practice subjects such as mathematics, Armenian and English."
            },
            {
                title: "Encourage creative learning",
                description: "Prepare simple educational games, reading activities and exercises that make learning enjoyable."
            },
            {
                title: "Build confidence",
                description: "Encourage children to ask questions, express their ideas and celebrate their progress."
            }
        ],

        preparation: [
            {
                title: "Taking part",
                description: "Be patient, friendly and ready to work with children of different learning levels. Previous teaching experience is helpful but not required."
            },
            {
                title: "What to bring",
                description: "Bring notebooks, pens and any educational materials you would like to use during the activities."
            },
            {
                title: "Before you set off",
                description: "The learning center address, meeting time and activity schedule will be shared after registration."
            }
        ]
    },

    "community-health": {
        title: "Community Health Outreach",
        category: "Healthcare",
        shortDescription: "Support our medical team and help organize free health activities for the community.",
        location: "Vanadzor, Lori, Armenia",
        date: "14 Nov 2026",
        image: "images/health.jpg",
        registered: 12,
        required: 24,

        fullDescription: "This community initiative brings volunteers and healthcare professionals together to support local residents through free health awareness activities. Volunteers will help organize the event, welcome visitors and make important health information easier to access.",

        extraTitle: "Healthy communities start with care",
        extraDescription: "Health awareness and access to reliable information can help people make informed decisions about their wellbeing. Small acts of support can make healthcare activities more welcoming and accessible.",

        tasksTitle: "How you'll help",
        tasks: [
            {
                title: "Welcome community members",
                description: "Help visitors find the right activity and guide them through the event."
            },
            {
                title: "Support event organization",
                description: "Prepare activity areas, organize materials and assist the healthcare team with non-medical tasks."
            },
            {
                title: "Share health information",
                description: "Help distribute educational materials and direct visitors to qualified healthcare professionals."
            }
        ],

        preparation: [
            {
                title: "Taking part",
                description: "Be respectful, responsible and comfortable communicating with people of different ages. Medical qualifications are not required for general volunteer tasks."
            },
            {
                title: "What to bring",
                description: "Bring a notebook, pen and comfortable clothing suitable for a full day of community activities."
            },
            {
                title: "Before you set off",
                description: "The event location, meeting time and assigned responsibilities will be provided after registration."
            }
        ]
    },

    "helping-older-people": {
        title: "A Helping Hand for Older People",
        category: "Support for families",
        shortDescription: "Bring groceries, conversation and everyday support to older people living alone.",
        location: "Yerevan, Armenia",
        date: "7-21 Nov 2026",
        image: "images/hand.jpg",
        registered: 15,
        required: 25,

        fullDescription: "This initiative connects volunteers with older people who may need additional everyday support. Through friendly visits, grocery assistance and simple acts of kindness, volunteers can help older residents feel more connected to their communities.",

        extraTitle: "A little kindness means a lot",
        extraDescription: "Social connection and practical support can make everyday life easier for older people. A friendly conversation, a helping hand or simply taking time to listen can have a meaningful impact.",

        tasksTitle: "How you'll help",
        tasks: [
            {
                title: "Help with everyday shopping",
                description: "Assist with grocery shopping and delivering essential items according to the agreed arrangements."
            },
            {
                title: "Spend time together",
                description: "Visit older residents, have friendly conversations and listen to their stories."
            },
            {
                title: "Offer practical support",
                description: "Help with simple everyday tasks while respecting each person's independence and privacy."
            }
        ],

        preparation: [
            {
                title: "Taking part",
                description: "Be patient, considerate and respectful. Follow the coordinator's instructions and maintain appropriate personal boundaries."
            },
            {
                title: "What to bring",
                description: "Bring comfortable clothing, a charged phone and any items specifically requested by the project coordinator."
            },
            {
                title: "Before you set off",
                description: "Visit arrangements and contact information will be shared after registration. Do not visit anyone without prior confirmation."
            }
        ]
    },

    "winter-essentials": {
        title: "Winter Essentials for Families",
        category: "Support for families",
        shortDescription: "Sort warm clothing and pack essential supplies for families who need extra support.",
        location: "Goris, Syunik, Armenia",
        date: "21 Nov 2026",
        image: "images/winter-halp.jpg",
        registered: 18,
        required: 20,

        fullDescription: "This project brings volunteers together to prepare winter essentials for families who need additional support during the colder months. Volunteers will help organize donated items, prepare supply packages and support the distribution process.",

        extraTitle: "Warmth is more than clothing",
        extraDescription: "Access to warm clothing and essential supplies can help families prepare for difficult winter conditions. Every carefully prepared package represents a contribution to a warmer and more supportive community.",

        tasksTitle: "How you'll help",
        tasks: [
            {
                title: "Sort donated items",
                description: "Organize clothing, blankets and other donated essentials by type, size and condition."
            },
            {
                title: "Prepare winter packages",
                description: "Pack suitable items into organized packages according to the project's distribution plan."
            },
            {
                title: "Support distribution",
                description: "Help the coordination team prepare and organize packages for delivery to participating families."
            }
        ],

        preparation: [
            {
                title: "Taking part",
                description: "Be ready for teamwork and light physical activities, including sorting and packing supplies."
            },
            {
                title: "What to bring",
                description: "Wear comfortable clothing and closed-toe shoes. Bring reusable gloves if you have them."
            },
            {
                title: "Before you set off",
                description: "The collection point, meeting time and distribution arrangements will be shared after registration."
            }
        ]
    },

    "digital-skills": {
        title: "Digital Skills, Shared with Care",
        category: "Community development",
        shortDescription: "Guide first-time learners through email, online services and everyday digital tools.",
        location: "Ijevan, Tavush, Armenia",
        date: "5-19 Dec 2026",
        image: "images/computer.jpg",
        registered: 8,
        required: 16,

        fullDescription: "This project helps community members become more confident using everyday digital tools. Volunteers will support beginners as they learn basic computer skills, use email and explore useful online services in a friendly learning environment.",

        extraTitle: "Digital knowledge opens doors",
        extraDescription: "Digital skills can make education, communication and everyday services more accessible. Sharing your knowledge can help others become more independent and confident in the digital world.",

        tasksTitle: "How you'll help",
        tasks: [
            {
                title: "Introduce basic computer skills",
                description: "Help learners become familiar with computers, keyboards, file management and basic applications."
            },
            {
                title: "Practice email and online services",
                description: "Guide participants through creating and using email accounts and navigating common online services safely."
            },
            {
                title: "Provide individual support",
                description: "Answer questions, repeat instructions when needed and help learners practice at their own pace."
            }
        ],

        preparation: [
            {
                title: "Taking part",
                description: "Be patient and comfortable explaining basic digital concepts. Previous experience helping beginners is useful but not required."
            },
            {
                title: "What to bring",
                description: "Bring a laptop if you have one, along with a notebook and pen for preparing simple learning materials."
            },
            {
                title: "Before you set off",
                description: "The training location, available equipment and session schedule will be confirmed after registration."
            }
        ]
    }

};








const registerVolunteerBtn = document.getElementById("registerVolunteerBtn");

if (registerVolunteerBtn) {
    registerVolunteerBtn.addEventListener("click", function () {
        const projectTitle = document.getElementById("projectTitle").textContent;

        const params = new URLSearchParams(window.location.search);
        const projectId = params.get("id");

        sessionStorage.setItem("selectedProjectTitle", projectTitle);
        sessionStorage.setItem("selectedProjectId", projectId);

        window.location.href = "volunteer-application.html";
    });
}


const applicationProjectTitle = document.getElementById("applicationProjectTitle");

if (applicationProjectTitle) {
    const selectedProjectTitle = sessionStorage.getItem("selectedProjectTitle");

    if (selectedProjectTitle) {
        applicationProjectTitle.textContent = selectedProjectTitle;
    }
}

const applicationCloseBtn = document.getElementById("applicationCloseBtn");

if (applicationCloseBtn) {
    applicationCloseBtn.addEventListener("click", function () {
        const projectId = sessionStorage.getItem("selectedProjectId");

        if (projectId) {
            window.location.href = `opportunity-details.html?id=${projectId}`;
        } else {
            window.location.href = "volunteering.html";
        }
    });
}









const detailsPage = document.querySelector(".opportunity-details-page");

if (detailsPage) {
    const params = new URLSearchParams(window.location.search);
    const opportunityId = params.get("id");
    const opportunity = opportunities[opportunityId];

    if (opportunity) {
        document.getElementById("projectTitle").textContent = opportunity.title;
        document.getElementById("projectShortDescription").textContent = opportunity.shortDescription;
        document.getElementById("projectLocation").textContent = opportunity.location;
        document.getElementById("projectDate").textContent = opportunity.date;

        document.getElementById("projectImage").src = opportunity.image;
        document.getElementById("projectImage").alt = opportunity.title;

        document.getElementById("projectRegistered").textContent = opportunity.registered;
        document.getElementById("projectRequired").textContent = opportunity.required;

        const percentage = Math.round(
            (opportunity.registered / opportunity.required) * 100
        );

        const available = Math.max(
            opportunity.required - opportunity.registered,
            0
        );

        document.getElementById("projectPercentage").textContent = percentage + "%";
        document.getElementById("projectProgress").style.width = percentage + "%";
        document.getElementById("projectAvailable").textContent = available;

        document.getElementById("projectFullDescription").textContent = opportunity.fullDescription;
        document.getElementById("projectExtraTitle").textContent = opportunity.extraTitle;
        document.getElementById("projectExtraDescription").textContent = opportunity.extraDescription;
        document.getElementById("projectTasksTitle").textContent = opportunity.tasksTitle;
        document.getElementById("projectCategoryText").textContent = opportunity.category;

        opportunity.tasks.forEach((task, index) => {
            const number = index + 1;

            document.getElementById(`taskTitle${number}`).textContent = task.title;
            document.getElementById(`taskDescription${number}`).textContent = task.description;
        });

        opportunity.preparation.forEach((item, index) => {
            const number = index + 1;

            document.getElementById(`preparationTitle${number}`).textContent = item.title;
            document.getElementById(`preparationDescription${number}`).textContent = item.description;
        });
    } else {
        alert("Opportunity not found.");
    }
}


// պառոլի վեականգնում

const forgotPasswordBtn = document.getElementById("forgotPasswordBtn");
const forgotPasswordModal = document.getElementById("forgotPasswordModal");
const forgotCloseBtn = document.getElementById("forgotCloseBtn");
const forgotPasswordForm = document.getElementById("forgotPasswordForm");
const resetMessage = document.getElementById("resetMessage");

if (forgotPasswordBtn && forgotPasswordModal) {

    forgotPasswordBtn.addEventListener("click", function () {
        forgotPasswordModal.classList.add("show");
    });

    forgotCloseBtn.addEventListener("click", function () {
        forgotPasswordModal.classList.remove("show");
    });

    forgotPasswordModal.addEventListener("click", function (event) {
        if (event.target === forgotPasswordModal) {
            forgotPasswordModal.classList.remove("show");
        }
    });

    forgotPasswordForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const email = document.getElementById("resetEmail").value;

        resetMessage.textContent =
            "If an account exists with this email, password reset instructions will be sent.";

        forgotPasswordForm.reset();
    });
}

// անձնական էջի տվյալները որ փոխում ենք , էջում էլա փոխվում
function saveSettings() {
    const userData = {
        firstName: document.getElementById("firstName").value,
        lastName: document.getElementById("lastName").value,
        employmentStatus: document.getElementById("employmentStatus").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        country: document.getElementById("country").value,
        city: document.getElementById("city").value
    };

    localStorage.setItem("hopeUserData", JSON.stringify(userData));// պահումա բրաուզերում, դրա հաշվին փոխվումա

}


document.addEventListener("DOMContentLoaded", function () {

    const saveButton = document.getElementById("saveSettingsBtn");

    // Պահպանված տվյալները բեռնում ենք դաշտերի մեջ
    function loadSettings() {
        const savedData = localStorage.getItem("hopeUserData");

        if (!savedData) return;

        const userData = JSON.parse(savedData);

        document.getElementById("firstName").value = userData.firstName || "";
        document.getElementById("lastName").value = userData.lastName || "";
        document.getElementById("employmentStatus").value = userData.employmentStatus || "";
        document.getElementById("email").value = userData.email || "";
        document.getElementById("phone").value = userData.phone || "";
        document.getElementById("country").value = userData.country || "Armenia";
        document.getElementById("city").value = userData.city || "";
    }

    // Փոփոխությունները պահպանում ենք
    function saveSettings() {
        const userData = {
            firstName: document.getElementById("firstName").value,
            lastName: document.getElementById("lastName").value,
            employmentStatus: document.getElementById("employmentStatus").value,
            email: document.getElementById("email").value,
            phone: document.getElementById("phone").value,
            country: document.getElementById("country").value,
            city: document.getElementById("city").value
        };

        localStorage.setItem("hopeUserData", JSON.stringify(userData));

        alert("Changes saved successfully!");
        location.href="profile.html"; //որ սեյվից հետո գնա էլի պռոֆիլ
    }

    if (saveButton) {
        saveButton.addEventListener("click", saveSettings);
    }

    loadSettings();
    
});


function loadProfileData() {
    const savedData = localStorage.getItem("hopeUserData");

    if (!savedData) return;

    const userData = JSON.parse(savedData);

    const profileName = document.getElementById("profileName");
    const profileEmail = document.getElementById("profileEmail");
    const profilePhone = document.getElementById("profilePhone");
    const profileCountry = document.getElementById("profileCountry");
    const profileCity = document.getElementById("profileCity");
    const profileEmployment = document.getElementById("profileEmployment");

    if (profileName) {
        profileName.textContent = `${userData.firstName} ${userData.lastName}`;
    }

    if (profileEmail) {
        profileEmail.textContent = userData.email;
    }

    if (profilePhone) {
        profilePhone.textContent = userData.phone;
    }

    if (profileCountry) {
        profileCountry.textContent = userData.country;
    }

    if (profileCity) {
        profileCity.textContent = userData.city;
    }

    if (profileEmployment) {
        profileEmployment.textContent = userData.employmentStatus;
    }
}

loadProfileData();

// Ելեն ավելացրել եմ փասվորդը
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