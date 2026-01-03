// Contact Form Validation
document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let msg = document.getElementById("msg");

    if (name === "" || email === "") {
        msg.style.color = "red";
        msg.innerText = "Please fill all fields!";
    } 
    else if (!email.includes("@")) {
        msg.style.color = "red";
        msg.innerText = "Enter a valid email!";
    } 
    else {
        msg.style.color = "green";
        msg.innerText = "Form submitted successfully!";
        document.getElementById("contactForm").reset();
    }
});

// Dynamic Image Gallery
function addImage() {
    let img = document.createElement("img");
    img.src = "https://via.placeholder.com/150";
    document.querySelector(".images").appendChild(img);
}
