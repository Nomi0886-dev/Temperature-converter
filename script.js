let celsiusInput = document.querySelector(".celsius");
let fahrenheitInput = document.querySelector(".fahrenheit");
let kelvinInput = document.querySelector(".kelvin");



function temprature(event){
    const currentValue = +event.target.value;

    switch (event.target.name) {
        case "celsius":
            fahrenheitInput.value = ((currentValue * 9/5) + 32).toFixed(2) ,"°F";
            kelvinInput.value = (currentValue + 273.15).toFixed(2);
            break;

        case "fahrenheit":
            celsiusInput.value = ((currentValue - 32) * 5/9).toFixed(2);
            kelvinInput.value = (currentValue  - 273.15).toFixed(2);
            break;

        case "kelvin":
            celsiusInput.value = (currentValue - 273.15).toFixed(2), "°F";
            fahrenheitInput.value = ((currentValue - 273.15) * 9/5 + 32).toFixed(2);
    
        default:
            break;
    }
}
celsiusInput.addEventListener("input", temprature);
fahrenheitInput.addEventListener("input", temprature);
kelvinInput.addEventListener("input", temprature);

