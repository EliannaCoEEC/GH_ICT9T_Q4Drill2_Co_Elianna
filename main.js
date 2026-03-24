// heat index
function compute_heatindex() {
     let temperature = parseFloat(document.getElementById('temperature').value);
     let humidity = parseFloat(document.getElementById('humidity').value);

    let heatindex = temperature + (0.33 * humidity) - 4;
    let status;

    if (heatindex <= 27) {
        status = 'Comfortable';
    } else if (heatindex <= 32) {
        status = 'Warm';
    } else if (heatindex <= 37) {
        status = 'Hot';
    } else if (heatindex <= 41) {
        status = 'Very Hot';
    } else if (heatindex >= 42) {
        status = 'Extreme Heat';
    } else {
        status = 'Invalid';
    }

    window.alert('Heat Index: ' + heatindex.toFixed(2) + '\nStatus: ' + status);
}


// instructions
function show_inst() {
    document.getElementById('show').innerHTML = 'Input the temperature (°C) and humidity (%), then click Check to see the heat index and its status.'
}