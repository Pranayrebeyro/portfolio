// ================================
// MOBILE MENU
// ================================

const menuBtn = document.getElementById("menuBtn");
const navMenu = document.querySelector(".nav-menu");

menuBtn.addEventListener("click", () => {
    const open = navMenu.classList.toggle("active");
    menuBtn.setAttribute("aria-expanded", open);
});

document.querySelectorAll(".nav-menu a").forEach(link => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("active");
        menuBtn.setAttribute("aria-expanded", "false");
    });
});


// ================================
// NAVBAR SCROLL
// ================================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 50);
});


// ================================
// CURRENT YEAR
// ================================

document.getElementById("currentYear").textContent =
    new Date().getFullYear();


// ================================
// PROJECT DATA
// ================================

const projects = [

    {
        title: "Roof Estimator",
        category: ["website", "frontend"],
        description:
            "A full-stack roofing application that helps customers estimate project costs through a guided form. Includes dynamic pricing, lead capture and an owner management panel for handling submitted enquiries.",
        technologies: ["React", "Node.js", "Express", "MongoDB"],
        demo: "https://roof-estimator-six-delta.vercel.app/",
        github: "https://github.com/Pranayrebeyro/roof-estimator"
    },

    {
        title: "Travel Unbounded",
        category: ["website", "frontend"],
        description:
            "A full-stack travel website designed to showcase destinations and collect travel enquiries. It includes destination content, responsive pages and a structured enquiry flow connected to the backend.",
        technologies: ["Next.js", "React", "Tailwind CSS", "MongoDB"],
        demo: "https://travel-unbounded-eight.vercel.app/",
        github: "https://github.com/Pranayrebeyro/travel-unbounded"
    },

    {
        title: "Recipe Finder",
        category: ["javascript", "frontend"],
        description:
            "A recipe discovery application that allows users to search for recipes based on available ingredients. It uses JavaScript to communicate with an external food API and dynamically displays the returned recipe information.",
        technologies: ["HTML", "CSS", "JavaScript", "API"],
        demo: null,
        github: "https://github.com/Pranayrebeyro/recipe-finder-food-api"
    }

];


// ================================
// DISPLAY PROJECTS
// ================================

const projectsGrid = document.getElementById("projectsGrid");

function displayProjects(filter = "all") {

    projectsGrid.innerHTML = "";

    projects
        .filter(project =>
            filter === "all" || project.category.includes(filter)
        )
        .forEach(project => {

            const card = document.createElement("article");

            card.className = "project-card";

            card.innerHTML = `

                <div class="project-content">

                    <h3>${project.title}</h3>

                    <p>${project.description}</p>

                    <div class="project-tech">

                        ${project.technologies
                            .map(tech => `<span>${tech}</span>`)
                            .join("")}

                    </div>

                    <div class="project-links">

                        ${project.demo
                            ? `<a href="${project.demo}" target="_blank" rel="noopener">Live Demo</a>`
                            : ""
                        }

                        <a href="${project.github}" target="_blank" rel="noopener">
                            GitHub
                        </a>

                    </div>

                </div>

            `;

            projectsGrid.appendChild(card);
        });
}

displayProjects();


// ================================
// PROJECT FILTER
// ================================

document.querySelectorAll(".filter-btn").forEach(button => {

    button.addEventListener("click", () => {

        document
            .querySelector(".filter-btn.active")
            ?.classList.remove("active");

        button.classList.add("active");

        displayProjects(button.dataset.filter);
    });

});


// ================================
// SKILL DATA
// ================================

const skills = [

    {
        name: "Frontend",
        level: "HTML  CSS  JavaScript  React  Next.js"
    },

    {
        name: "Backend",
        level: "Node.js  Express.js"
    },

    {
        name: "Database",
        level: "MongoDB Postgresql SQL"
    },

    {
        name: "Tools",
        level: "Git  GitHub  REST APIs  Vercel"
    }

];


// ================================
// DISPLAY SKILLS
// ================================

const skillsGrid = document.getElementById("skillsGrid");

skills.forEach(skill => {

    const card = document.createElement("article");

    card.className = "skill-card";

    card.innerHTML = `

        <h3>${skill.name}</h3>

        <p>${skill.level}</p>

    `;

    skillsGrid.appendChild(card);

});


// ================================
// CONTACT FORM
// ================================

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", event => {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {

        formMessage.textContent =
            "Please fill in all fields.";

        return;
    }

    formMessage.textContent =
        "Thanks! Your message is ready to send.";

    contactForm.reset();

});