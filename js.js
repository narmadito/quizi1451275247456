function classifyNumber(n) {
    if (n > 0) {
        console.log("Positive");
    } else if (n < 0) {
        console.log("Negative");
    } else {
        console.log("Zero");
    }

    if (n !== 0) {
        if (n % 2 === 0) {
            console.log("Even");
        } else {
            console.log("Odd");
        }
    }
}


function checkAge(age) {
    if (age < 0 || age > 120) {
        console.log("Invalid age");
    } else if (age <= 12) {
        console.log("Child");
    } else if (age <= 17) {
        console.log("Teen");
    } else if (age <= 64) {
        console.log("Adult");
    } else {
        console.log("Senior");
    }
}


function isPrime(num) {
    if (num < 2) return false;
    for (let i = 2; i < num; i++) {
        if (num % i === 0) return false;
    }
    return true;
}

for (let i = 1; i <= 50; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
        console.log("FizzBuzz");
    } else if (i % 3 === 0) {
        console.log("Fizz");
    } else if (i % 5 === 0) {
        console.log("Buzz");
    } else if (isPrime(i)) {
        console.log("Prime");
    } else {
        console.log(i);
    }
}


const user = {
    name: "Nugo",
    scores: [10, 20, 30, 40]
};

let sum = 0;
for (let i = 0; i < user.scores.length; i++) {
    sum += user.scores[i];
}

let average = sum / user.scores.length;
user.passed = average >= 25;

console.log(user);


const calc = (a, b, type) => {
    let results = {
        add: a + b,
        sub: a - b,
        mul: a * b,
        div: a / b
    };

    return results[type] || "Invalid";
};