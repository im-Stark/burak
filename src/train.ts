console.log("Hello World!")

// TASK M: 

// Shunday function yozing, u raqamlardan tashkil topgan array qabul qilsin va array ichidagi har bir raqam uchun raqamni ozi va hamda osha raqamni kvadratidan tashkil topgan object hosil qilib, hosil bolgan objectlarni array ichida qaytarsin.
// MASALAN: getSquareNumbers([1, 2, 3]) return [{number: 1, square: 1}, {number: 2, square: 4}, {number: 3, square: 9}]

function getSquareNumbers(numbers:number[]){

    const list = numbers.map((ele) =>{
        interface Square {
            number:number;
            squares:number;
        }

        const squaree: Square = {
            number:ele,
            squares:ele*ele
        }
        console.log(squaree)

    })

}

getSquareNumbers([12,3,4]);