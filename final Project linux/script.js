var input = document.getElementById("input");
var button = document.getElementById("button");

button.addEventListener("click", function () { 
            if(input.value.trim() === "stitch" || input.value.trim() === "8888") {
        window.location.href = "main.html";
    }else {
        alert("пожалуйста,заполните все поля");
    }
});