const tempInput = document.getElementById("tempInput");
const unitSelect = document.getElementById("unitSelect");
const convertBtn = document.getElementById("convertBtn");
const errorMsg = document.getElementById("errorMsg");
const resultBox = document.getElementById("resultBox");
const label1 = document.getElementById("label1");
const val1 = document.getElementById("val1");
const label2 = document.getElementById("label2");
const val2 = document.getElementById("val2");

function convertTemperature() {
  const rawValue = tempInput.value.trim();

  if (rawValue === "" || isNaN(rawValue)) {
    errorMsg.textContent = "Please enter a valid numeric temperature.";
    resultBox.classList.add("hidden");
    return;
  }

  const temp = parseFloat(rawValue);
  const unit = unitSelect.value;

  // Absolute zero validation
  if (
    (unit === "C" && temp < -273.15) ||
    (unit === "F" && temp < -459.67) ||
    (unit === "K" && temp < 0)
  ) {
    errorMsg.textContent = "Temperature cannot be below absolute zero!";
    resultBox.classList.add("hidden");
    return;
  }

  errorMsg.textContent = "";

  if (unit === "C") {
    const f = (temp * 9) / 5 + 32;
    const k = temp + 273.15;
    label1.textContent = "Fahrenheit (°F)";
    val1.textContent = `${f.toFixed(2)} °F`;
    label2.textContent = "Kelvin (K)";
    val2.textContent = `${k.toFixed(2)} K`;
  } else if (unit === "F") {
    const c = ((temp - 32) * 5) / 9;
    const k = c + 273.15;
    label1.textContent = "Celsius (°C)";
    val1.textContent = `${c.toFixed(2)} °C`;
    label2.textContent = "Kelvin (K)";
    val2.textContent = `${k.toFixed(2)} K`;
  } else if (unit === "K") {
    const c = temp - 273.15;
    const f = (c * 9) / 5 + 32;
    label1.textContent = "Celsius (°C)";
    val1.textContent = `${c.toFixed(2)} °C`;
    label2.textContent = "Fahrenheit (°F)";
    val2.textContent = `${f.toFixed(2)} °F`;
  }

  resultBox.classList.remove("hidden");
}

convertBtn.addEventListener("click", convertTemperature);

tempInput.addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    convertTemperature();
  }
});