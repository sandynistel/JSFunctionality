/*
1.	Write a function fizzBuzz() that takes a number n and loops from 1 to n.
o	If the number is divisible by 3 → print "Fizz"
o	If the number is divisible by 5 → print "Buzz"
o	If divisible by BOTH 3 and 5 → print "FizzBuzz"
o	Otherwise → print the number itself
*/
/*

let fizzNumber = () => {

    let value = document.getElementById("userInput").value;
    console.log(`The output number is ${value}`);

    if (value % 3 === 0 && value % 5 === 0) {
        console.log("FizzBuzz");
    } else if (value % 5 === 0) {
        console.log("Buzz");
    } else if (value % 3 === 0) {
        console.log("Fizz");
    } else {
        console.log(`Number ${value} is not divisible by 3 or 5`);
    }
}
*/

/*
2.	Count the number of vowels in a string
o	Write a function that takes a string as input and counts how many vowels are present in it.
*/

/*
let fizzNumber = () => {

    let vowelArray = ["a", "e", "i", "o", "u"]
    let stringValue = document.getElementById("userInput").value.toLowerCase();
    let count = 0;

    for (let i = 0; i < stringValue.length; i++) {
        for (let j = 0; j < vowelArray.length; j++) {
            if (stringValue[i] === vowelArray[j]) {
                count++;

            }
        }
    }

    if (count === 0) {
        console.log(`No vowel in a string ${stringValue}`);
    } else {
        console.log(`The total number of vowel in a word ${stringValue} 
            is ${count}`);
    }

}

*/

/*
3.	Square Calculator
o	Write a function that returns the square of a given number.

*/

/*
let fizzNumber = () => {

    let value = document.getElementById("userInput").value;

    let squareNumber = value ** 2;
    console.log(`The square of number ${value} is ${squareNumber}`);
}
*/

/*
4.	Convert Celsius to Fahrenheit
o	Create a function to convert a temperature from Celsius to Fahrenheit using the formula:
F = C × 9/5 + 32
*/
/*
let fizzNumber = () => {
    let celciusValue = document.getElementById("userInput").value;

    let fValue = celciusValue * (9 / 5) + 32;

    console.log(`The value of ${celciusValue} celcius is ${fValue}F`);
}
*/
/*
5.	Largest of Three Numbers
o	Write a function that takes three numbers and returns the largest one.
*/

/*
let fizzNumber = () => {
    let firstNumber = Number(document.getElementById("userInput1").value);
    let secondNumber = Number(document.getElementById("userInput2").value);
    let thirdNumber = Number(document.getElementById("userInput3").value);

    console.log(`Numbers By User`);
    console.log(`${firstNumber}, ${secondNumber}, ${thirdNumber}`);

    let numberArray = [firstNumber, secondNumber, thirdNumber]

    let maxNumber = numberArray[0];

    for (let n of numberArray) {
        if (n > maxNumber) {
            maxNumber = n;
        }
    }
    console.log(`The max number is ${maxNumber}`);


}
    */


/*
6.	Find the Sum of First N Natural Numbers
o	Write a function that takes a number n and returns the sum of first n natural numbers.
*/

/*
let fizzNumber = () => {
    let numberToSum = document.getElementById("userInput").value;
    console.log(`The N number is ${numberToSum}`);

    let totalSum = 0;

    for (let i = 0; i <= numberToSum; i++) {
        totalSum = totalSum + i;
    }

    console.log(`The total sum is ${totalSum}`);
}
    */




/*
7.	Use for…of loop to find the total number of characters in a string.
o	Write a JavaScript function that takes a string as input and calculates the total number of characters present in it using a for...of loop. The function should return the final count.
*/

let fizzNumber = () => {
    let stringToCalc = document.getElementById("userInput").value;
    console.log(`String to calc: "${stringToCalc}"`);

    let count = 0;

    for (let alphabets of stringToCalc) {
        count++;

    }

    console.log(count);

}
