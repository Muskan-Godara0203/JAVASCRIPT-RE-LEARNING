function add(a, b) {
    return a + b;
}

// const add = (a, b) => a + b;

const functionName = (parameters) => {
    // code
    return result;
};

const square = (num) => {
    return num * num;
};

const square2 = (num) => num * num; //Single parameter Shortcut

const greet = () => "Hello!"; //ZERO PARAMETERS
const add = (a, b) => a + b; //TWO PARAMETERS

// Whenever the function needs more than one line of logic, we use {} curly braces

const getGrade = (score) => {
    if (score >= 90) {
        return "A";
    } else {
        return "F";
    }
};

// EXERCISE 1 : Square(num)
// ORIGINAL
function squaare(num) {
    return num * num;
}

// Arrow Function
const square3 = (num) => num * num;

console.log(square(2));

// EXERCISE 2: aa(a, b)
// ORIGINAL
function add(a, b)