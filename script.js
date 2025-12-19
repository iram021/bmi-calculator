let isMetric = true;

document.getElementById("metricBtn").onclick = () => {
  isMetric = true;
  document.getElementById("metricBtn").classList.add("btn-primary");
  document.getElementById("imperialBtn").classList.remove("btn-primary");
  document.getElementById("imperialBtn").classList.add("btn-outline-primary");

  document.getElementById("heightUnit").textContent = "cm";
  document.getElementById("weightUnit").textContent = "kg";
};

document.getElementById("imperialBtn").onclick = () => {
  isMetric = false;
  document.getElementById("imperialBtn").classList.add("btn-primary");
  document.getElementById("metricBtn").classList.remove("btn-primary");
  document.getElementById("metricBtn").classList.add("btn-outline-primary");

  document.getElementById("heightUnit").textContent = "in";
  document.getElementById("weightUnit").textContent = "lbs";
};

function calculateBMI() {
  let height = parseFloat(document.getElementById("height").value);
  let weight = parseFloat(document.getElementById("weight").value);

  if (!height || !weight) {
    alert("Please enter height and weight!");
    return;
  }

  let bmi;

  if (isMetric) {
    bmi = weight / ((height / 100) ** 2);
  } else {
    bmi = 703 * (weight / (height * height));
  }

  bmi = bmi.toFixed(2);

  document.getElementById("resultBox").classList.remove("d-none");
  document.getElementById("bmiValue").textContent = bmi;

  let status =
    bmi < 18.5 ? "Underweight" :
    bmi < 25   ? "Normal weight" :
    bmi < 30   ? "Overweight" : "Obese";

  document.getElementById("bmiStatus").textContent = status;
}
