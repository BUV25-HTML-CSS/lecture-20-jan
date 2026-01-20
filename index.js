// Konsollen
// Console.WriteLine('Hejsan');
console.log('Hejsan klassen!');

// Variabler
// int nmbr = 3;
// string name = 'Olle';
// bool isCool = false;
// var nmbr = 4;

// När vi deklarerar variabler använder vi 1 av följande 2 nyckelord: let och const
let nmbr = 3;
console.log(typeof nmbr);
nmbr = 'Jesper';
console.log(typeof nmbr);


// Funktioner
sayHello('Jesper');
function sayHello(name) {
    console.log('Hello ' + name + '!');
}

let myName = 'Jesper';
console.log(myName);
myName = changeName(myName);
sayHello(myName);

function changeName(name) {
    name = 'Ola';
    return name;
}

// Selektion
if(3 !== '3') {
    console.log('true');
} else {
    console.log('false');
}

// Iteration
for(let i = 0; i < 3; i++) {
    console.log(i);
}

// DOM


// Eventlyssnare