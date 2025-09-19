// Form submit demo
function submitForm() {
    const name = document.getElementById("name").value;
    const response = document.getElementById("formResponse");

    if (name.trim() !== "") {
        response.innerHTML = "✅ Thanks, " + name + "! Your message has been submitted.";
    } else {
        response.innerHTML = "⚠️ Please enter your name before submitting.";
    }
}

// Toggle background color
function toggleBackground() {
    document.body.classList.toggle("light-blue");
}
