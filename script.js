function calculateBMI() {
    let weight = document.getElementById("weight").value;
    let height = document.getElementById("height").value;

    if (weight === "" || height === "") {
        document.getElementById("result").innerHTML = "⚠️ Please enter all values";
        return;
    }

    weight = parseFloat(weight);
    height = parseFloat(height) / 100;

    let bmi = weight / (height * height);

    let category = "";

    if (bmi < 18.5) {
        category = "Underweight 😔";
    } else if (bmi < 25) {
        category = "Normal ✅";
    } else if (bmi < 30) {
        category = "Overweight ⚠️";
    } else {
        category = "Obese 🚨";
    }

    document.getElementById("result").innerHTML =
        `Your BMI: ${bmi.toFixed(1)} <br> Category: ${category}`;
}