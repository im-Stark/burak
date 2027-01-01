/*
        TASK Q:

Shunday function yozing, u 2 ta parametrga ega bo'lib
birinchisi object, ikkinchisi string bo'lsin.
Agar qabul qilinayotgan ikkinchi string, objectning
biror bir propertysiga mos kelsa, 'true', aks holda mos kelmasa 'false' qaytarsin.

MASALAN: hasProperty({ name: "BMW", model: "M3" }, "model"); return true;
Ushbu misolda, 'model' string, objectning propertysiga mos kelganligi uchun 'true' natijani qaytarmoqda
*/

function hasProperty(obj: Record<string, unknown>, ele:string) {
    const element = ele;
    const props = obj;
    // const rs = Object.entries(props);
    for(let i in props){
        if(i === element || props[i] === element){
            return true;
        }
    }
    // console.log("rs: ",rs)

    // console.log(props)
    // return true;    

}

const result = hasProperty({ name: "BMW", model: "M3" }, "model");
console.log(result);




/*
Traditional FD => BSSR => EJS
Modern FD => SPA = > REACT
*/

/*
TASK P:

Parametr sifatida yagona object qabul qiladigan function yozing.
Qabul qilingan objectni nested array sifatida convert qilib qaytarsin

MASALAN: objectToArray( {a: 10, b: 20}) return [['a', 10], ['b', 20]]

*/
//test
// function objectToArray(obj:{}){
//     let paired = Object.entries(obj) 

//     // const nestedList = paired.map((ele) =>{
//     //     console.log(ele)
//     // })
//     return paired;
// }

// const result = objectToArray({a: 10, b: 20});
// console.log(result)

    /*
    Objectlarni arrayga key va value lariiga ozgartiradi misol uchun;
    const num = {a:5, b:6}
    Object.entries(num)
    natija: [["a",5], ['b',6]]

    Shunga oxshash:
    Object.keys(obj) => faqat keylarini arrayni icida olib beradi
    Object.values(obj) => faqat valuelarini ozini array ichida olib beradi
    
    */

// TASK O:

// Shunday function yozing va u har xil qiymatlardan iborat array qabul qilsin.
// Va array ichidagi sonlar yig'indisini hisoblab chiqgan javobni qaytarsin

// MASALAN: calculateSumOfNumbers([10, "10", {son: 10}, true, 35]); return 45

// Yuqoridagi misolda array tarkibida faqatgina ikkita yagona son mavjud bular 10 hamda 35
// Qolganlari nested bo'lib yoki type'lari number emas

// function calculateSumOfNumbers(arr: unknown[]): number {
//     let sum: number = 0;

//     for (let i = 0; i < arr.length; i++) {
//         const value = arr[i];
//         if (typeof value === "number") {
//         //agar number ga teng bolsa qosh
//         sum += value
//         // console.log(sum += value)
//         }
//     }

//     return sum;
// }

// console.log(calculateSumOfNumbers([20, "10", { son: 10 }, true, 35]));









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

