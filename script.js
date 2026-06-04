// Welcome Message

window.addEventListener("load", () => {

    setTimeout(() => {

        alert(
            "🏥 Welcome to Kumari Medical And General Stores!\n\nYour Trusted Healthcare Partner."
        );

    }, 800);

});

// Smooth Fade Animation

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

});

document.querySelectorAll(
    ".section, .service-card, .why-card, .stat-box, .contact-card"
).forEach((el) => {

    observer.observe(el);

});

const counters = document.querySelectorAll('.counter');

counters.forEach(counter => {

let updateCounter = () => {

const target = +counter.getAttribute('data-target');
const count = +counter.innerText;

const increment = target / 100;

if(count < target){

counter.innerText = Math.ceil(count + increment);

setTimeout(updateCounter,20);

}else{

counter.innerText = target + "+";

}

};

updateCounter();

});

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll",()=>{

let current = "";

sections.forEach(section=>{

const sectionTop = section.offsetTop;

if(pageYOffset >= sectionTop - 150){

current = section.getAttribute("id");

}

});

navLinks.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href").includes(current)){

link.classList.add("active");

}

});

});

// Current Year in Footer (Future Ready)

const footer = document.querySelector("footer");

if(footer){

    const year = new Date().getFullYear();

    footer.innerHTML = `
        <h3>Kumari Medical And General Stores</h3>
        <p>Your Trusted Healthcare Partner</p>
        <p>© ${year} All Rights Reserved</p>
    `;

}
