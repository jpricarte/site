// Series function

function leibniz(curr_val_4, iteration) {
    return curr_val_4 + ((-1)**iteration / (2*iteration + 1));
}

function newton(curr_partial_val, iteration) {
    return curr_partial_val + 
        ( (-1) ** ((iteration**2 - iteration)/2) / (2*iteration + 1))
}

function binary_digits(current_partial_val, iteration) {
    var p1 = 2 / (4 * iteration + 1)
    var p2 = 2 / (4 * iteration + 2)
    var p3 = 1 / (4 * iteration + 3)
    return current_partial_val + (((-1) ** iteration) / (4 ** iteration)) * (p1+p2+p3)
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

var iterations_limit=0;
var limit_interval = null;

function update_interval(multiplier = 1, limit_operations=null) {
    if (interval) {
        clearInterval(interval);
        interval = null;
    }
    if (limit_interval) {
        clearInterval(limit_interval);
        limit_interval = null;
    }
    
    var myInterval = document.getElementById("interval-range").value;

    if (limit_operations) {
        iterations_limit = limit_operations;
        limit_interval = setInterval(() => {
            if (current_iteration >= iterations_limit) {
                clearInterval(interval);
                clearInterval(limit_interval);
                alert("Para maior precisão, use o plano Premium! Caso contrário, você estará limitado a 5 iterações.")
            }
        }, myInterval);
    }

    interval = setInterval(update_pi_interface, multiplier * myInterval);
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

function use_binary_digits() {
    current_pi_partial = 0;
    current_pi = 0;
    current_iteration = 0;
    constant_multiplier = 1;
    current_function = binary_digits;
    alert("Por ser uma conta gratuita, o tempo entre iterações nesse modelo será 100x maior que o tempo inserido.")
    update_interval(100, 5);
}

// Callable function

function update_pi_interface() {
    increase_precision();
    document.getElementById("pi-value").innerHTML = "π = " + (current_pi || "Indefinido");
    document.getElementById("iteration-value").innerHTML = "Iterações: " + current_iteration;
}
