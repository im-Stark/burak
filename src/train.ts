// Masalani izohi
// TASK M: 

// Shunday function yozing, u raqamlardan tashkil topgan array qabul qilsin va array ichidagi har bir raqam uchun raqamni ozi va hamda osha raqamni kvadratidan tashkil topgan object hosil qilib, hosil bolgan objectlarni array ichida qaytarsin.
// MASALAN: getSquareNumbers([1, 2, 3]) return [{number: 1, square: 1}, {number: 2, square: 4}, {number: 3, square: 9}];


// masalani yechimi:

function getSquareNumbers(numbers: number[]) {

interface Square {
    number: number;
    square: number;
}

const list = numbers.map((ele): Square => {
    const squaree: Square = {
        number: ele,
        square: ele * ele
    };

    return squaree;
});

return list;
}

console.log(getSquareNumbers([12, 3, 4]));
