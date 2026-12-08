// Notes on possible reworking examples:
// instead of manually rendering these dom objects, make a separate function that calls a given dom element.
// Example:
// function render(element, content, err = null) {
//     if (err !== null) {
//         setError(element, true);
//         element.textContent = err;
//         return false;
//     } else {
//         element.classList.remove("error");
//         element.textContent = content;
//     }
// }
// we can then make an object for the content of a page and wrap it in that for the function.
// make separate function for setting the classname of the header to err?
function setError(element, isSet) {
    // isSet = true or false value, false means remove error, true means set error
    if (isSet) {
        element.classList.add("error");
    } else {
        element.classList.remove("error");
    }
}
function normalizeData(data) {
    // header, headerShort, bodyTemp, bodyCurrentCon, footerTime
    return {
        header: `Location: ${data.resolvedAddress}`,
        headerShort: data.currentConditions.conditions,
        bodyTemp: `Temp: ${data.currentConditions.temp}${unit} / Feels like: ${data.currentConditions.feelslike}${unit}`,
        bodyCurrentCon: `Current conditions: ${data.description}`,
        footerTime: `Time: ${time}`,
        footerTimeZone: `Timezone: ${data.timezone}`,
    };
}
export const render = {
    samplePrint(data, DOM, unit, time) {
        DOM.header.classList.remove("error");
        // setError(DOM.header, false);
        // const normalData = normalizeData(data);
        // render(DOM.header, normalData.header);
        // This could then be used in an iterative form in a for loop or something to render all DOM elements
        // This way!
        // Object.entries(DOM).map((item, i) => render(item, Object.values(normalData)[i])) ?? something like this
        DOM.header.textContent = `Location: ${data.resolvedAddress}`;
        DOM.headerShort.textContent = `${data.currentConditions.conditions}`;
        DOM.bodyTemp.textContent = `Temp: ${data.currentConditions.temp}${unit} / Feels like: ${data.currentConditions.feelslike}${unit}`;
        DOM.bodyCurrentCon.textContent = `Current conditions: ${data.description}`;
        DOM.footerTime.textContent = `Time: ${time}`;
        DOM.footerTimeZone.textContent = `Timezone: ${data.timezone}`;
    },
    printError(err, DOM) {
        DOM.header.classList.add("error");
        // setError(DOM.header, true);
        DOM.header.textContent = err;
        DOM.headerShort.textContent = "";
        DOM.bodyTemp.textContent = "";
        DOM.bodyCurrentCon.textContent = "";
        DOM.footerTime.textContent = "";
        DOM.footerTimeZone.textContent = "";
    },
    handleBackground(data, DOM) {
        try {
            const time = data.currentConditions.datetime;
            if (time > "18:00:00" || time < "06:00:00") {
                DOM.body.className = "night";
            } else if (time < "18:00:00" || time > "06:00:00") {
                DOM.body.className = "day";
            }
        } catch {
            DOM.body.className = "";
        }
    },
    clearDOM(DOM) {
        // setError(DOM.header, false);
        DOM.header.textContent = "";
        DOM.headerShort.textContent = "";
        DOM.bodyTemp.textContent = "";
        DOM.bodyCurrentCon.textContent = "";
        DOM.footerTime.textContent = "";
        DOM.footerTimeZone.textContent = "";
    },
};
