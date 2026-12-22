
console.log("Welcome to CareerConnect!");

function welcomeMessage() {
    console.log("Your career journey starts here!");
}

welcomeMessage();

// Internship Data: Array and Objects
const internshipData = [
    {
        role: "Web Development Intern",
        company: "Tech Solutions",
        duration: "2 Months",
        mode: "Remote",
        category: "web"
    },
    {
        role: "Python Developer Intern",
        company: "Code Academy",
        duration: "3 Months",
        mode: "Hybrid",
        category: "python"
    },
    {
        role: "UI/UX Design Intern",
        company: "Creative Studio",
        duration: "2 Months",
        mode: "Remote",
        category: "design"
    }
];

// Dynamic Internship Display
const internshipList = document.getElementById("internshipList");

function displayInternships(data) {
    internshipList.innerHTML = "";

    data.forEach(function (internship) {
        const card = document.createElement("div");
        card.className = "internship-card";

        card.innerHTML = `
            <h2>${internship.role}</h2>
            <p>Company: ${internship.company}</p>
            <p>Duration: ${internship.duration}</p>
            <p>Mode: ${internship.mode}</p>
            <button class="btn apply-btn"
                data-role="${internship.role}">Apply Now</button>
        `;

        internshipList.appendChild(card);
    });
}

if (internshipList) {
    displayInternships(internshipData);
}

// Search and Category Filter
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");

function filterInternships() {
    const searchText = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value;

    const filteredData = internshipData.filter(function (internship) {
        const matchesSearch =
            internship.role.toLowerCase().includes(searchText) ||
            internship.company.toLowerCase().includes(searchText);

        const matchesCategory =
            selectedCategory === "all" ||
            internship.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    displayInternships(filteredData);
}

if (searchInput && categoryFilter && internshipList) {
    searchInput.addEventListener("input", filterInternships);
    categoryFilter.addEventListener("change", filterInternships);
}

// Apply Now Button
const applyMessage = document.getElementById("applyMessage");

if (internshipList) {
    internshipList.addEventListener("click", function (event) {
        if (event.target.classList.contains("apply-btn")) {
            const role = event.target.dataset.role;
            document.getElementById("selectedRole").value = role;
            document.getElementById("selectedRole").value = role;

document.getElementById("applicationForm").scrollIntoView({
    behavior: "smooth"
});

            applyMessage.textContent =
                "You selected " + role +
                ". Thank you for your interest!";

            applyMessage.style.color = "#2474d2";
            applyMessage.style.textAlign = "center";
            applyMessage.style.margin = "20px";
            applyMessage.style.fontWeight = "bold";
        }
    });
}

// Application Form Validation
const applicationForm = document.getElementById("applicationForm");

if (applicationForm) {
    applicationForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const studentName =
            document.getElementById("studentName").value.trim();

        const studentEmail =
            document.getElementById("studentEmail").value.trim();

        const selectedRole =
            document.getElementById("selectedRole").value;

        const formMessage = document.getElementById("formMessage");

        if (!studentName || !studentEmail || !selectedRole) {
            formMessage.textContent = "Please fill in all fields!";
            formMessage.style.color = "red";
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(studentEmail)) {
            formMessage.textContent =
                "Please enter a valid email address!";
            formMessage.style.color = "red";
            return;
        }

        formMessage.textContent =
            "Thank you, " + studentName +
            "! Your demo application for " + selectedRole +
            " is submitted.";

        formMessage.style.color = "green";
        applicationForm.reset();
    });
}

// Mobile Navigation Toggle

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
        navLinks.classList.toggle("active");

        if (navLinks.classList.contains("active")) {
            menuToggle.textContent = "✕";
        } else {
            menuToggle.textContent = "☰";
        }
    });
}
