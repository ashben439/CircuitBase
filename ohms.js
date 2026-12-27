let calculation = document.getElementById("calculation");
let voltage = document.getElementById("Voltage");
let current = document.getElementById("Current");
let result = document.getElementById("result");
let button = document.querySelector(".betten");
let labels = document.querySelectorAll(".maindiv label");
function updateLabels() {
    voltage.value = "";
    current.value = "";
    result.value = "";
    if(calculation.value === "Current"){
        labels[0].textContent = "Voltage (V)";
        labels[1].textContent = "Resistance (Ω)"
        voltage.placeholder = "Enter Voltage";
        current.placeholder ="Enter Resistance";
    }
    else if(calculation.value === "Voltage"){
        labels[0].textContent = "Current (I)";
        labels[1].textContent = "Resistance (Ω)";
        voltage.placeholder = "Enter Current";
        current.placeholder = "Enter Resistance";
    }
    else if (calculation.value === "Resistance"){
        labels[0].textContent = "Voltage (V)";
        labels[1].textContent = "Current (I)";
        voltage.placeholder = "Enter Voltage";
        current.placeholder = "Enter Current";
    }
}
updateLabels();
calculation.addEventListener("change", updateLabels);
voltage.addEventListener("input", function() {
    result.value = "";
});

current.addEventListener("input", function() {
    result.value = "";
});
button.addEventListener("click" , function(){
    let first = Number(voltage.value);
    let second = Number(current.value);
    let answer;
    if(voltage.value === "" || current.value === ""){
        result.value = "Enter both values";
        return;
    }
    if(calculation.value === "Current"){
        if(second === 0){
            result.value = "Resistance cannot be zero";
            return;
        }
        answer = first/second;
    }
    else if (calculation.value === "Voltage"){
        answer = first*second;
    }
    else if(calculation.value === "Resistance"){
        if(second === 0){
            result.value= "Current cannot be zero";
            return;
        }
        answer = first/second;
    }
    result.value = answer.toFixed(3);
});