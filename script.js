// Auto year
document.getElementById("year").textContent = new Date().getFullYear();

// Typing animation
const words = ["Adsan Chy", "Web Developer", "CSIT Student"];
let i = 0;
let j = 0;
let currentWord = "";
let isDeleting = false;
const typingSpeed = 150;

function type() {
    if(i >= words.length) i = 0;

    currentWord = words[i];

    if(!isDeleting){
        document.querySelector(".typing").textContent = currentWord.slice(0,j+1);
        j++;
        if(j === currentWord.length){
            isDeleting = true;
            setTimeout(type, 1000);
            return;
        }
    } else {
        document.querySelector(".typing").textContent = currentWord.slice(0,j-1);
        j--;
        if(j === 0){
            isDeleting = false;
            i++;
        }
    }
    setTimeout(type, typingSpeed);
}

type();


//form submission

document.querySelector(".contact-form").addEventListener("submit", function(e){
    e.preventDefault();
    alert("Thank you! Message sent successfully.");
    this.reset();
});


// for skills section
window.addEventListener("load", () => {
    document.querySelectorAll(".progress-bar").forEach(bar => {
        bar.style.width = bar.getAttribute("data-width");
    });
});