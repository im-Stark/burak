/*Project standards
- Loffin standards
- naming standards
        function, method, variable = CAMEL 
        class => PASCAL  
        folder: KEBAB
        css => SNAKE 
- ERROR HANDLING



Trditional API
REst API
GraphQl Api
*/




















// TASK N:

// Shunday function yozing, u string qabul qilsin va string palindrom yani togri oqilganda ham, orqasidan oqilganda ham bir hil oqiladigan soz ekanligini aniqlab boolean qiymat qaytarsin.

// MASALAN: palindromCheck("dad") return true;  palindromCheck("son") return false;

// function palindromCheck(input:string):boolean{
//     let word = input.split("");
//     let reversed: string[] = [] ;
//     const newList = word.map((ele) =>{
//         reversed.push(ele);
//     })
//     reversed.reverse()

//     let text:string = '';
//     for(let i =0; i< reversed.length; i++){
//         text+=reversed[i]
//     }

//     if(input  === text){
//         console.log('This word is Polindrome:', input)
//         return true;
//     }else{
//         return false;
//     }
   
// }

// console.log(palindromCheck("pop"))











// Masalani izohi
// TASK M: 

// Shunday function yozing, u raqamlardan tashkil topgan array qabul qilsin va array ichidagi har bir raqam uchun raqamni ozi va hamda osha raqamni kvadratidan tashkil topgan object hosil qilib, hosil bolgan objectlarni array ichida qaytarsin.
// MASALAN: getSquareNumbers([1, 2, 3]) return [{number: 1, square: 1}, {number: 2, square: 4}, {number: 3, square: 9}];


// masalani yechimi:

// function getSquareNumbers(numbers: number[]) {

// interface Square {
//     number: number;
//     square: number;
// }

// const list = numbers.map((ele): Square => {
//     const squaree: Square = {
//         number: ele,
//         square: ele * ele
//     };

//     return squaree;
// });

// return list;
// }

// console.log(getSquareNumbers([12, 3, 4]));

