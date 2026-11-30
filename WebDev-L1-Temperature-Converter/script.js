
const temperatureInput = document.getElementById("temperature");
const fromUnit = document.getElementById("fromUnit");
const toUnit = document.getElementById("toUnit");
const convertBtn = document.getElementById("convertBtn");
const result = document.getElementById("result");
const errorMessage = document.getElementById("errorMessage");

function convertTemperature(value, from, to) {
    let celsius;

    // First convert the input temperature to Celsius
    if (from === "celsius") {
        celsius = value;
    } else if (from === "fahrenheit") {
        celsius = (value - 32) * 5 / 9;
    } else {
        celsius = value - 273.15;
    }

    // Then convert Celsius to the selected output unit
    if (to === "celsius") {
        return celsius;
    } else if (to === "fahrenheit") {
        return (celsius * 9 / 5) + 32;
    } else {
        return celsius + 273.15;
    }
}

convertBtn.addEventListener("click", function () {
    const value = parseFloat(temperatureInput.value);
    const from = fromUnit.value;
    const to = toUnit.value;

    errorMessage.textContent = "";

    if (temperatureInput.value.trim() === "" || !Number.isFinite(value)) {
        result.textContent = "Please enter a valid temperature.";
        errorMessage.textContent = "Temperature value is required.";
        return;
    }

    // Temperatures below absolute zero are not valid
    let celsius;

    if (from === "celsius") {
        celsius = value;
    } else if (from === "fahrenheit") {
        celsius = (value - 32) * 5 / 9;
    } else {
        celsius = value - 273.15;
    }

    if (celsius < -273.15) {
        result.textContent = "Invalid temperature";
        errorMessage.textContent = "Temperature cannot be below absolute zero.";
        return;
    }

    const convertedValue = convertTemperature(value, from, to);
    const symbols = {
        celsius: "°C",
        fahrenheit: "°F",
        kelvin: "K"
    };

    result.textContent =
        `${convertedValue.toFixed(2)} ${symbols[to]}`;

    if (from === to) {
        result.textContent =
            `${value.toFixed(2)} ${symbols[to]}`;
    }
});
