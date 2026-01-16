let number = document.getElementById('number').value;

function minusz() {
    console.log(number)
    let value = number - 1;
    document.getElementById('number').innerHTML = value;
}

function plusz() {
    console.log(number)
    let value = number + 1;
    document.getElementById('number').innerHTML = value;
}

function min10() {
    console.log(number)
    let value = number - 10;
    document.getElementById('number').innerHTML = value;
}

function plu10() {
    console.log(number)
    let value = number + 10;
    document.getElementById('number').innerHTML = value;
}