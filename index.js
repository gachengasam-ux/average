const submissions = [
    ["Alice", "Math", 80],
    ["Bob", "Math", 70],
    ["Alice", "Science", 90],
    ["Bob", "Science", 60],
    ["Alice", "Math", 85]
];

const data = {
    Alice: {
        Math: [80, 85],
        Science: [90]
    },
    Bob: {
        Math: [70],
        Science: [60]

    }

};
function getAverageScore(data) {
    let totalScience = 0;
    let totalMath = 0;
    let countMath = 0;
    let countScience = 0;
    Object.values(data).forEach((student) => {
        if (student.Math) {
            totalMath += student.Math.reduce((x, y) => x + y, 0);
            countMath += student.Math.length;
        }
        if (student.Science) {
            totalScience += student.Science.reduce((x, y) => x + y, 0);
            countScience += student.Science.length;
        }
    });

    return {
        math: countMath ? totalMath / countMath : 0,
        science: countScience ? totalScience / countScience : 0
    };
}
const dat_a = {
    Alice: {
        Math: [80, 85],
        Science: [90]
    },
    Bob: {
        Math: [70],
        Science: [60]

    }

}

console.log(getAverageScore(dat_a));



