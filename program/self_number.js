/**
 * generator function
 * example: d(75) = 75 + 7 + 5 = 87
 * 1. n -> convert to string -> 75 = "75"
 * 2. "75" -> split -> expected: ["7", "5"]
 * 3. sum -> n + loop ["7", "5"]
 * 
 * find self numbers 1-5000
 * 1. create variable object -> let say const obj = {};
 * 2. loop 1-5000
 *    - const result -> call getGeneratorNumber(i)
 *    - set obj.[result] += 1
 *    - 
 * 
 * bilangan yang tidak memiliki generator sama sekali
 * 1, 3, 5, 7, 9, 20, 31, 42, 53, 64, 75, 86, dan 97
 * 1 -> 1 + 1 = 2 -> generatornya 2 adalah 1
 * 3 -> 3 + 3 = 6 -> generatornya 6 adalah 3
 * 5 -> 5 + 5 = 10 -> generatornya 10 adalah 5
 * 7 -> 7 + 7 = 14 -> generatornya 14 adalah 7
 * 20 -> 20 + 2 + 0 = 22 -> generatornya 22 adalah 20
 */

function getGeneratorNumber(n) {
    const arrNum = `${n}`.split('');

    let result = n;
    for (let i = 0; i < arrNum.length; i++) {
        const element = arrNum[i];
        result += Number(element);
    }

    return result;
}

// getGeneratorNumber(75);
// getGeneratorNumber(25);
// getGeneratorNumber(38);
// getGeneratorNumber(1234);

function sumSelfNumbers(n) {
    const obj = {};
    for (let index = 1; index <= n; index++) {
        obj[index] = 0;
    }

    for (let index = 1; index <= n; index++) {
        const genResult = getGeneratorNumber(index);
        if (obj[genResult] === 0) obj[genResult] += 1;
    }

    let result = 0;
    for (let index = 1; index <= n; index++) {
        if (obj[index] === 0) result += index;
    }

    return result;
}

// console.log('sumSelfNumbers(100) = ', sumSelfNumbers(100));
console.log('sumSelfNumbers(5000) = ', sumSelfNumbers(5000)); // 1227365