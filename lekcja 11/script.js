"use strick";

let form = document.getElementById("contacy-form")
let results = document.getElementById("result")

form.addEventListener("sumbit", function(event){
    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;

    results.textContent = "Dziękujemy," + name
    + "! Wiadomość wysłana z adresu " + email + ".";

});