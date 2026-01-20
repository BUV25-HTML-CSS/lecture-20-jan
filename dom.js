console.log(document);

const sectionRef = document.querySelector('#pageSection');
console.log(sectionRef);

const textRefs = document.querySelectorAll('.text-field');
console.log(textRefs);

for(let index = 0; index < textRefs.length; index++) {
    textRefs[index].textContent = 'Heja Arsenal x' + (index + 1) + '!';

    if(index % 2 === 0) {
        // Ändra textfärg till röd
        // textRefs[index].setAttribute('style', 'color: red;');
        // textRefs[index].style = 'color: red;';

        // Bättre sätt
        // textRefs[index].style.color = 'red';

        // Bästa sättet
        textRefs[index].classList.add('t-red');

    } else {
        // Ändra bakgrundsfärg till röd
        textRefs[index].classList.add('b-red');
    }

    if(index === textRefs.length - 1) {
        textRefs[index].id = 'hejaArsenal';
    }
}

const textRef = document.createElement('p');
textRef.textContent = 'Heja Arsenal x6!';
sectionRef.appendChild(textRef);

const newTextRef = document.createElement('p');
newTextRef.textContent = 'Heja Arsenal x4.5!';
const lastRef = document.querySelector('#hejaArsenal');
sectionRef.insertBefore(newTextRef, lastRef);

textRef.addEventListener('click', printToConsole);

function printToConsole() {
    console.log('Nu klickade du!');    
}

for(let ref of textRefs) {
    ref.addEventListener('mouseover', (event) => {
        event.target.classList.toggle('t-red');
        event.target.classList.toggle('b-red');
    });
}