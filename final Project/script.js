var input = document.getElementById("input");
var button = document.getElementById("button");

button.addEventListener("click", function () { 
            if(input.value === "stitch" || input.value === "8888") {
        window.location.href = "main.html";
    }else {
        result.innerHTML = "Please fill in all the fields.";
    }if(input.value !== "stitch" && input.value !== "8888"){
        result.innerHTML = "Incorrect password.";
    }
});