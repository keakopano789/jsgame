function startGame(){
let secretnumber = 25;
let userinput = Number(prompt("Choose a number"));

while (userinput != secretnumber) {

    if (userinput >= 0 && userinput <= 100) {

        if (userinput > secretnumber) {
            alert("Your number is too high");
        }

        else if (userinput < secretnumber) {
            alert("Your number is too low");
        }

    } else {
        alert("Please enter a number between 0 and 100");
    }

    
    userinput = Number(prompt("Choose a number"));
}

alert("You have guessed correctly!");
}
