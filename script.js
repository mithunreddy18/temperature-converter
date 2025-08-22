

const celciusEle=document.querySelector("#celcius");
const fahrenheitEle=document.querySelector("#fahrenheit");
const kelvinEle=document.querySelector("#Kelvin");



function computeTemp(event) {

    const currvalue= +event.target.value;


    switch(event.target.name) {
        case "celcius":
            fahrenheitEle.value = (currvalue * 1.8 + 32).toFixed(2);
            kelvinEle.value = (currvalue + 273.15).toFixed(2);
            break;

        case "fahrenheit":
            celciusEle.value = ((currvalue - 32) / 1.8).toFixed(2);
            kelvinEle.value = (currvalue - 32) / 1.8 + 273.15;
            break;

        case "kelvin":
            celciusEle.value = currvalue - 273.15;
            fahrenheitEle.value = ((currvalue - 273.15) * 1.8 + 32).toFixed(2);
            break;

        default:
            break;

    }




    
}


