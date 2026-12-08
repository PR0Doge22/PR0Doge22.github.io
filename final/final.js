const rollButton = document.getElementById("rollButton");
const goButton = document.querySelector(".go-button");
const diceContainer = document.querySelector(".dice-container");

// function that rolls dice
// function that holds a specific die
// function that sets phone # display to array values

// create starting state for the board thing
// dice go from 0-9

// comment because the thing is not updating

const dieValues = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

const holdDisplay = document.getElementById("holdDisplay")
let holds = 8;

function updatePhoneNumber() {

    for (let i=0; i < 10; i++) {
        

        const digit = document.getElementById("dig"+i);
        digit.textContent = dieValues[i];

        const die = document.getElementById("die"+i);
        die.textContent = dieValues[i];
    }
}

function rollDice() {
    // console.log("dice rolled")

    for (let i = 0; i < 10; i++) { // goes from 0->9
        const die = document.getElementById("die"+i);
        if (die.classList.contains("held")) {} else {
            dieValues[i] = Math.floor(Math.random() * 10);
        }
    }
    
    updatePhoneNumber();
}

function holdDie(index) {
    const die = document.getElementById("die"+index);
    const digit = document.getElementById("dig"+index);

    if (die.classList.contains("held")) {
        holds += 1;
        die.classList.remove("held");
        digit.classList.remove("held");

    } else {
        if (holds > 0) {
            holds -= 1;
            die.classList.add("held");
            digit.classList.add("held");
        }
    }

    holdDisplay.textContent = "Your Dice (" + holds + " Holds)"
}

function resetBoard() {
    alert("You entered " + dieValues[0] + dieValues[1] + dieValues[2] + " - " + dieValues[3] + dieValues[4] + dieValues[5] + " - " + dieValues[6] + dieValues[7] + dieValues[8] + dieValues[9]);

    console.log("Reset Board");
    holds = 8;
    holdDisplay.textContent = "Your Dice (" + holds + " Holds)"
    for (let i=0; i < 10; i++) {
        

        const digit = document.getElementById("dig"+i);
        digit.classList.remove("held");

        const die = document.getElementById("die"+i);
        die.classList.remove("held");
    }
}


// for (const die of diceContainer.children) {
//   die.addEventListener("click", () => holdDie(die));
// }

for (let i=0; i<10; i++) {
    const die = document.getElementById("die"+i); 
    die.addEventListener("click", () => holdDie(i));
}



rollButton.addEventListener("click", () => rollDice());
goButton.addEventListener("click", () => resetBoard());