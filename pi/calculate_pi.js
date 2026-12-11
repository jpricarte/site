// Series function

function leibniz(curr_val_4, iteration) {
    return curr_val_4 + ((-1)**iteration / (2*iteration + 1));
}

function newton(curr_partial_val, iteration) {
    return curr_partial_val + 
        ( (-1) ** ((iteration**2 - iteration)/2) / (2*iteration + 1))
}

// Generalizations

function doNothing() {}

var current_pi_partial = 0;
var current_pi = 0;
var current_iteration = 0;
var constant_multiplier = 0;
var current_function = doNothing;

function increase_precision() {
    current_pi_partial = current_function(current_pi_partial, current_iteration);
    current_pi = current_pi_partial * constant_multiplier;
    current_iteration++;
}

// Interface functions

var interval = null;

function update_interval() {
    if (interval)
            clearInterval(interval);
    
    var myInterval = document.getElementById("interval-range").value;
    interval = setInterval(update_pi_interface, myInterval);
}

function use_liebniz() {
    current_pi_partial = 0;
    current_pi = 0;
    current_iteration = 0;
    constant_multiplier = 4;
    current_function = leibniz;
    update_interval();
}

function use_newton() {
    current_pi_partial = 0;
    current_pi = 0;
    current_iteration = 0;
    constant_multiplier = 2 * Math.sqrt(2);
    current_function = newton;
    update_interval();
}

// Callable function

function update_pi_interface() {
    increase_precision();
    document.getElementById("pi-value").innerHTML = "π = " + (current_pi || "Indefinido");
    document.getElementById("iteration-value").innerHTML = "Iterações: " + current_iteration;
}
