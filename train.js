/*
TASK L: 

Shunday function yozing, u string qabul qilsin va string ichidagi hamma sozlarni chappasiga yozib va sozlar ketma-ketligini buzmasdan stringni qaytarsin.
MASALAN: reverseSentence("we like coding!") return "ew ekil gnidoc";

*/

function reverseSentence(a) {
  let word = a.split(" ");
  let reversed = [];
  const newList = word.map((ele) => {
    // console.log(ele.split("").reverse().join(""));
    reversed.push(ele.split("").reverse().join(""));
  });

  console.log(reversed.join(" "));
}

reverseSentence("Assalomu alaykum hammaga!");
