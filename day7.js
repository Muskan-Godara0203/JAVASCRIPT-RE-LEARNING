scores = [95, 82, 67, 74, 88, 59, 100];

total = 0

for (i = 0; i < scores.length; i++){
    let score = [scores[i]];
    let grade;

    if (score > 90) {
        grade = "A";
    } else if (score > 80){
        grade = "B";
    } else if (score > 70) {
        grade = "C";
    } else if (score > 60) {
        grade = "D";
    } else {
        grade = "Fail";
    }
    console.log(`${score}: ${grade}`);
    total+=score;
}

avg = total/scores.length
console.log(`The Average is ${avg}`);