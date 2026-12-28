function register() {
    alert("Welcome to TechNova!")
}
document.getElementById("registrationform")
.addEventListener("submit",
    function(event){
        event.preventDefault();
        alert("Registration successful");
});
const themeBtn=
document.getElementById("themeBtn");
themeBtn.addEventListener("click",
function() {
document.body.classList.toggle("dark-mode");
});