//6.1
function isPalindrome(word) {
    const cleanWord = word.toLowerCase().replace(/\s/g, '');
    const reversedWord = cleanWord.split('').reverse().join('');
    if (cleanWord === reversedWord) {
        console.log(`Слово ${word} является палиндромом`);
    } else {
        console.log(`Слово ${word} не является палиндромом`);
    }
}

isPalindrome('Довод');    
isPalindrome('Сантимент');

//6.2
function getUniqueValues(arr) {
    uniqueArr = Array.from(new Set(arr));
    console.log(uniqueArr);
}

const arr = [1, 2, 3, 1, 5, 4, 2, 3, 5, 'they', 'don\'t', 'know', 'that', 'we', 'know', 'that', 'they', 'know'];
getUniqueValues(arr);

//6.3
function createArray() {
    const userInput = prompt('Введите любое число:');
    const number = Number(userInput);    
    if (number >= 0) {
        const result = [];
        for (let i = 0; i <= number; i += 1) {
            result.push(i);
        }
        console.log(result);    
    } else {
        console.log('Число должно быть больше нуля!');
    }
}

createArray();

//6.4
function ticTacToe(size) {
    let result = '';    
    for (let i = 0; i < size; i += 1) {
        let row = '';
        for (let j = 0; j < size; j += 1) {
            if ((i + j) % 2 === 0) {
                row += 'x ';
            } else {
                row += 'o ';
            }
        }
        result += row + '\n';
    } 
    console.log(result);
}

ticTacToe(3);

//6.5
function extractAllValues(obj) {
    const arrValues = [];
    for (let key in obj) {
        if (obj.hasOwnProperty(key)) {
            const value = obj[key];
            if (Array.isArray(value)) {
                for (let item of value) {
                    arrValues.push(item);
                }
            } else {
                arrValues.push(value);
            }
        }
    }    
    console.log(arrValues);
}

const obj = {
    some: 'some',
    dom: 'text',
    arr: [1, 2, 3, 4, 5],
    tom: 'there'
};
extractAllValues(obj);
