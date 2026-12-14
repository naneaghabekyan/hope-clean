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
    "after-school": {
        title: "After-School Learning Centers",
        category: "Education",
        shortDescription: "Quality education and a safe space for children in rural communities.",
        location: "Rural communities across Armenia",
        date: "Schedule will be announced",
        image: "images/education.jpg",
        registered: 18,
        required: 30,

        fullDescription: "After-School Learning Centers provide children in rural communities with a safe and welcoming place to learn after regular school hours. Volunteers help students with homework, strengthen their understanding of school subjects and take part in educational activities that make learning engaging and enjoyable.",

        extraTitle: "A safe space to learn and grow",
        extraDescription: "Some children need additional time, attention and encouragement to reach their learning goals. By sharing your knowledge and creating a supportive atmosphere, you can help children build confidence and discover their abilities.",

        tasksTitle: "How you'll help",
        tasks: [
            {
                title: "Support homework and school subjects",
                description: "Help children review lessons, complete homework and practice subjects such as mathematics, Armenian and English."
            },
            {
                title: "Lead learning activities",
                description: "Prepare reading sessions, educational games and simple group exercises suitable for the children's ages."
            },
            {
                title: "Encourage every learner",
                description: "Listen to children's questions, celebrate their progress and help create a friendly, respectful learning environment."
            }
        ],

        preparation: [
            {
                title: "Taking part",
                description: "Be patient, supportive and comfortable working with children. Teaching experience is helpful, but a willingness to help and learn is most important."
            },
            {
                title: "What to bring",
                description: "Bring a notebook, pens and any age-appropriate learning materials or activity ideas you would like to share."
            },
            {
                title: "Before you set off",
                description: "The learning center address, volunteer schedule and age groups will be confirmed by the project coordinator after registration."
            }
        ]
    },

    "child-health": {
        title: "Children’s Health Support",
        category: "Healthcare",
        shortDescription: "Providing essential care and medical treatment for children in need.",
        location: "Partner healthcare centers in Armenia",
        date: "Schedule will be announced",
        image: "images/health.jpg",
        registered: 12,
        required: 24,

        fullDescription: "Children’s Health Support helps children and families access essential healthcare and treatment. Volunteers support the work of partner healthcare teams by helping families navigate activities, organizing non-medical tasks and creating a calm, welcoming environment for children receiving care.",

        extraTitle: "Every child deserves a healthy future",
        extraDescription: "Access to healthcare can make a lasting difference in a child's life. Volunteers contribute by offering practical support to families and healthcare staff, while medical decisions and treatment remain the responsibility of qualified professionals.",

        tasksTitle: "How you'll help",
        tasks: [
            {
                title: "Welcome children and families",
                description: "Greet visitors, provide basic directions and help families find the appropriate service or activity."
            },
            {
                title: "Assist with non-medical activities",
                description: "Organize materials, prepare activity spaces and help keep shared areas comfortable and welcoming."
            },
            {
                title: "Support child-friendly activities",
                description: "Help arrange games, reading or creative activities that can make waiting periods more comfortable for children."
            }
        ],

        preparation: [
            {
                title: "Taking part",
                description: "Be patient, caring and respectful of children's and families' privacy. Medical qualifications are not required for the non-medical volunteer tasks described in this program."
            },
            {
                title: "What to bring",
                description: "Wear clean, comfortable clothing and bring a notebook and pen. Follow any additional requirements provided by the healthcare partner."
            },
            {
                title: "Before you set off",
                description: "The partner center, meeting time and volunteer responsibilities will be shared after registration. Follow all health, hygiene and safety instructions."
            }
        ]
    },

    "food": {
        title: "Food Assistance for Families",
        category: "Support for families",
        shortDescription: "Delivering food packages to vulnerable families across Armenia.",
        location: "Communities across Armenia",
        date: "Schedule will be announced",
        image: "images/food.jpg",
        registered: 20,
        required: 35,

        fullDescription: "Food Assistance for Families supports households facing food insecurity by preparing and delivering essential food packages. Volunteers work with the coordination team to sort donated and purchased supplies, pack family parcels and help organize their distribution to participating households.",

        extraTitle: "A food package can bring real relief",
        extraDescription: "Reliable access to essential food items helps families manage difficult periods with greater security. Careful preparation, respectful communication and coordinated delivery help ensure that assistance reaches the people it is intended for.",

        tasksTitle: "How you'll help",
        tasks: [
            {
                title: "Sort food supplies",
                description: "Check, organize and group food items according to the distribution list and the coordinator's instructions."
            },
            {
                title: "Prepare family packages",
                description: "Pack essential food products into parcels and check that each package follows the project guidelines."
            },
            {
                title: "Help with distribution",
                description: "Assist the team with organizing deliveries and handing packages to participating families respectfully."
            }
        ],

        preparation: [
            {
                title: "Taking part",
                description: "Be ready to work as part of a team and help with light lifting, sorting and packing. Treat every family with dignity and respect."
            },
            {
                title: "What to bring",
                description: "Wear comfortable clothing and closed-toe shoes. Reusable gloves may be useful during sorting and packing."
            },
            {
                title: "Before you set off",
                description: "The collection point, distribution area, schedule and any transport arrangements will be confirmed after registration."
            }
        ]
    },

    "infrastructure": {
        title: "Community Infrastructure",
        category: "Community development",
        shortDescription: "Improving basic infrastructure for stronger, more resilient communities.",
        location: "Rural communities across Armenia",
        date: "Schedule will be announced",
        image: "images/community.jpg",
        registered: 14,
        required: 28,

        fullDescription: "Community Infrastructure brings volunteers and local residents together to improve shared spaces and support practical community projects. Depending on the local plan, activities may include cleaning public areas, helping refresh community spaces, planting greenery and assisting with simple improvement projects under the guidance of the organizing team.",

        extraTitle: "Better shared spaces strengthen communities",
        extraDescription: "Safe, accessible and welcoming public spaces help residents connect and take part in community life. Working together on local improvements encourages cooperation and gives residents a stronger sense of ownership of the places they share.",

        tasksTitle: "How you'll help",
        tasks: [
            {
                title: "Improve shared spaces",
                description: "Help clean and organize selected public areas such as community yards, parks or shared outdoor spaces."
            },
            {
                title: "Assist with community projects",
                description: "Support simple painting, planting, sorting or setup activities assigned by the project coordinator."
            },
            {
                title: "Work with local residents",
                description: "Coordinate with community members and other volunteers to keep activities organized and respectful of local needs."
            }
        ],

        preparation: [
            {
                title: "Taking part",
                description: "Be ready for teamwork and light physical tasks. Some activities may take place outdoors; follow the coordinator's safety instructions and do not perform work requiring professional qualifications."
            },
            {
                title: "What to bring",
                description: "Wear comfortable clothes that can get dirty and sturdy closed-toe shoes. Bring water and work gloves if available."
            },
            {
                title: "Before you set off",
                description: "The exact site, activity plan, meeting point and required equipment will be confirmed after registration."
            }
        ]
    },

    "emergency": {
        title: "Emergency Relief",
        category: "Emergency relief",
        shortDescription: "Providing urgent assistance to communities affected by natural disasters and crisis.",
        location: "Affected communities in Armenia",
        date: "Based on response needs",
        image: "images/emergency.jpg",
        registered: 22,
        required: 40,

        fullDescription: "Emergency Relief supports communities affected by natural disasters and other crises. Volunteers help the response team with practical, non-specialist tasks such as sorting donated supplies, preparing relief packages, organizing essential items and supporting distribution through designated coordination points.",

        extraTitle: "Organized help matters in a crisis",
        extraDescription: "During emergencies, communities need timely and coordinated support. Volunteers make a valuable contribution by following established procedures, helping relief teams stay organized and treating affected people with care and dignity.",

        tasksTitle: "How you'll help",
        tasks: [
            {
                title: "Sort donated supplies",
                description: "Organize food, hygiene products, clothing and other approved donations according to the team's instructions."
            },
            {
                title: "Prepare relief packages",
                description: "Pack essential items into clearly organized packages based on the current needs identified by coordinators."
            },
            {
                title: "Support distribution teams",
                description: "Help manage supplies and assist at approved distribution points under the supervision of the response team."
            }
        ],

        preparation: [
            {
                title: "Taking part",
                description: "Be calm, responsible and ready to follow instructions. Volunteers must not enter unsafe areas, carry out rescue operations or perform tasks requiring specialist training."
            },
            {
                title: "What to bring",
                description: "Wear practical clothing and closed-toe shoes. Bring water and a charged phone; wait for the coordinator's instructions about any additional equipment."
            },
            {
                title: "Before you set off",
                description: "Only travel to a confirmed volunteer location after receiving instructions from the response coordinator. Locations and activities may change depending on safety conditions."
            }
        ]
    },

    "youth": {
        title: "Youth Development",
        category: "Youth development",
        shortDescription: "Empowering young people through education and community projects.",
        location: "Youth centers and communities across Armenia",
        date: "Schedule will be announced",
        image: "images/youth.jpg",
        registered: 16,
        required: 30,

        fullDescription: "Youth Development creates opportunities for young people to learn, connect and take an active role in their communities. Volunteers support educational workshops, group activities, mentoring sessions and community projects that help young people develop confidence, practical skills and a sense of responsibility.",

        extraTitle: "Young people can shape their communities",
        extraDescription: "When young people have access to supportive spaces and meaningful activities, they can discover their strengths and turn ideas into action. Volunteers help create an encouraging environment where every participant can contribute.",

        tasksTitle: "How you'll help",
        tasks: [
            {
                title: "Support workshops and activities",
                description: "Help prepare and facilitate educational, creative and teamwork activities for young participants."
            },
            {
                title: "Encourage participation",
                description: "Help young people share ideas, work together and take part in discussions and group projects."
            },
            {
                title: "Assist with community initiatives",
                description: "Support the planning and organization of youth-led activities that respond to local community needs."
            }
        ],

        preparation: [
            {
                title: "Taking part",
                description: "Be approachable, responsible and interested in working with young people. Communication and teamwork skills are useful; relevant experience is welcome but not essential."
            },
            {
                title: "What to bring",
                description: "Bring a notebook, pen and any workshop materials requested by the coordinator."
            },
            {
                title: "Before you set off",
                description: "The youth center, participant age group, session schedule and activity plan will be provided after registration."
            }
        ]
    },

    "scholarships": {
        title: "Scholarships for Students",
        category: "Education",
        shortDescription: "Helping talented students access higher education.",
        location: "Students across Armenia",
        date: "Schedule will be announced",
        image: "images/scholarship.jpg",
        registered: 10,
        required: 20,

        fullDescription: "Scholarships for Students helps talented and motivated students overcome financial barriers to higher education. Volunteers support the program by sharing information about scholarship opportunities, helping with application preparation activities and assisting the team with student outreach and program administration.",

        extraTitle: "Talent deserves an opportunity",
        extraDescription: "Financial challenges should not prevent motivated students from pursuing their educational goals. Through organized support and guidance, this program helps students learn about available opportunities and prepare stronger applications.",

        tasksTitle: "How you'll help",
        tasks: [
            {
                title: "Share scholarship information",
                description: "Help communicate program information, eligibility guidance and application deadlines to interested students."
            },
            {
                title: "Support application preparation",
                description: "Assist students with organizing documents, checking application requirements and preparing materials, without making decisions on their behalf."
            },
            {
                title: "Help with outreach and events",
                description: "Support information sessions, student meetings and other activities that connect applicants with the program team."
            }
        ],

        preparation: [
            {
                title: "Taking part",
                description: "Be organized, attentive and respectful of students' personal information. Clear communication and basic computer skills are helpful."
            },
            {
                title: "What to bring",
                description: "Bring a laptop if available, along with a notebook and pen. Any required program materials will be provided by the coordinator."
            },
            {
                title: "Before you set off",
                description: "The application support format, meeting location and schedule will be shared after registration."
            }
        ]
    },

    "digital-skills": {
        title: "Digital Skills for Youth",
        category: "Education",
        shortDescription: "Providing technology education and future-ready skills.",
        location: "Youth centers and communities across Armenia",
        date: "Schedule will be announced",
        image: "images/digital.jpg",
        registered: 8,
        required: 16,

        fullDescription: "Digital Skills for Youth helps young people develop practical technology skills and prepare for a digital future. Volunteers support learning sessions in areas such as computer basics, online safety, productivity tools, digital communication and introductory technology topics.",

        extraTitle: "Digital skills create new opportunities",
        extraDescription: "Technology is an important part of education, work and everyday life. By sharing practical knowledge, volunteers can help young people become more confident, creative and responsible digital users.",

        tasksTitle: "How you'll help",
        tasks: [
            {
                title: "Teach practical digital skills",
                description: "Help participants practice computer basics, file organization, document creation and other everyday digital tasks."
            },
            {
                title: "Introduce online safety",
                description: "Discuss safe browsing, privacy, strong passwords and responsible behavior when using online platforms."
            },
            {
                title: "Support hands-on projects",
                description: "Guide young people through simple digital exercises and small projects while encouraging questions and independent learning."
            }
        ],

        preparation: [
            {
                title: "Taking part",
                description: "Be comfortable using everyday digital tools and explaining them in a clear, patient way. Previous teaching experience is helpful but not required."
            },
            {
                title: "What to bring",
                description: "Bring a laptop if you have one, plus a notebook and pen. The coordinator will confirm what equipment is available at the learning location."
            },
            {
                title: "Before you set off",
                description: "The participant age group, training location, session schedule and topics will be confirmed after registration."
            }
        ]
    },

    "teachers": {
        title: "Teacher Training Program",
        category: "Education",
        shortDescription: "Training and tools for teachers in village schools.",
        location: "Village schools across Armenia",
        date: "Schedule will be announced",
        image: "images/training.jpg",
        registered: 9,
        required: 18,

        fullDescription: "Teacher Training Program supports educators in village schools by helping them access practical learning resources, training activities and useful classroom tools. Volunteers assist with workshop organization, preparation of materials and basic technology support so teachers can explore new approaches to teaching.",

        extraTitle: "Supporting teachers supports every learner",
        extraDescription: "Teachers play a central role in their communities. Access to useful resources, peer learning and practical training can help educators strengthen classroom activities and create more engaging learning experiences for students.",

        tasksTitle: "How you'll help",
        tasks: [
            {
                title: "Prepare training materials",
                description: "Help organize presentations, printed resources and practical exercises for teacher workshops."
            },
            {
                title: "Assist during workshops",
                description: "Welcome participants, support group activities and help facilitators keep sessions organized."
            },
            {
                title: "Provide basic technology support",
                description: "Help teachers use available digital tools and equipment during training activities, within your level of knowledge."
            }
        ],

        preparation: [
            {
                title: "Taking part",
                description: "Be organized, communicative and willing to support adult learners. Experience with education, presentations or digital tools is useful but not mandatory."
            },
            {
                title: "What to bring",
                description: "Bring a laptop if available, a notebook and a pen. Training materials and any additional equipment needs will be communicated by the coordinator."
            },
            {
                title: "Before you set off",
                description: "The participating school, workshop location, meeting time and volunteer responsibilities will be confirmed after registration."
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