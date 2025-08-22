// const person = {
//     firstname: "Otabek",
//     lastname : "Uktamov"
// } 
// function salomber (salom){
//     console.log(`${salom}, ${this.firstname},${this.lastname} !.`);
// }
// salomber.call(person, "Salomaleykum");



// const student1 = {
//     name:"Otabek",
//     grade: "5",
//     introduction: function () {
//         console.log(this.name + "student in grade" + this.grade + ".");
//     },
// };

// const student2 = {
//     name:"Xamidullo",
//     grade:"6",
// };
// let result = student1.introduction.bind(student2);
// result();





// // const otabek = "otabek";
// // let toliqism = "";

// // for (let i = 0; i < otabek.length; i++) {
// //     toliqism = otabek + " uktamov";
// // }

// // console.log(toliqism);
// const person = {
//     name: "Alice",
//     age:30,
//     email: "uktamovotabek@gmail.com",
// };

// const {name,age} = person; 
// console.log(name);
// console.log(age);


// const person = {
//     name: "Alice",
//     age:30,
//     email: "uktamovotabek@gmail.com",
// };
// const {name, ...rest} = person;
// console.log(rest);


// function callMeWhenPizzaReady (){
//     console.log("hellom pitza tayyor boldi keling");
// }

// function orderPizz(callback){
//     console.log("Pitzza buturtma qilindi. Pishirish jarayoni boshlandi");

//     setTimeout(function () {

//         callback();

//     },2000);


// }
// orderPizz(callMeWhenPizzaReady);

// const ism = prompt("ismingizni kiriting:")
// const yosh = Number(prompt('Yoshinginzni kiriting'))

// let result = `Qadrli ${ism}.siz 
// ${2025 - yosh} yilda tuglganszz. Va sz 
// ${yosh * 12} oy, 
// ${yosh * 365 } kun.,`

// alert(result)
// let tasdiq = confirm(result1);

// if (tasdiq) {
//   alert(" Rahmat! Ma’lumotlar tasdiqlandi.");
// } else {
//   alert(" Iltimos, ma’lumotlaringizni qayta kiriting.");
// }



// function hisoblaVaTastiqlash() {
// const ism = prompt("Ismingizni kiriting:");
// const yosh = Number(prompt("Yoshingizni kiriting:"));

// let day = new Date()
// const hozirgiYil = day.getFullYear()
// const tugilganYil = hozirgiYil - yosh;
// const oy = yosh * 12;
// const kun = yosh * 365; 
// const soat = kun * 24;
// const daqiqa = soat * 60;
// const soniya = daqiqa * 60;

// let result = `Qadrli ${ism}, siz 
// ${tugilganYil}-yilda tugilgansiz. Va siz taxminan:
//  ${oy} oy,
//  ${kun} kun,
//  ${soat} soat,
//  ${daqiqa} daqiqa,
//  ${soniya} soniya yashagansiz.

//  Shu malumotlar togrimi?`;

//  console.log(result);

// let tasdiq = confirm(result);
// if (tasdiq) {
//   alert("Rahmat! Malumotlar tasdiqlandi.");
// } else {
//   alert("Iltimos, malumotlaringizni qayta kiriting.");
// }
// }

// setTimeout(hisoblaVaTastiqlash, 2000);
// Callback funksiyani ishlatadigan asosiy funksiya
// function malumotOlish(callback) {
//   const ism = prompt("Ismingiz kiriting");
//   const tugilganYil = Number(prompt("tugilgan yilingz"));

//   const hozirgiYil = new Date().getFullYear();
//   const yosh = hozirgiYil - tugilganYil;

//   // Callback'ni chaqiramiz va unga ism va yoshni uzatamiz
//   callback(ism, yosh);
// }

// // Tasdiqlash va chiqarish funksiyasi (callback)
// function tasdiqlash(ism, yosh) {
//   const result = `Qadrli ${ism}, siz hozirda ${yosh} yoshdasiz. \n\nUshbu ma'lumotlar togrimi?`;

//   let tasdiq = confirm(result);

//   if (tasdiq) {
//     alert(" Malumot tasdiqlandi.");
//   } else {
//     alert("Malumot rad etildi.");
//   }
// }

// // Ishga tushurish
// malumotOlish(tasdiqlash);



// function getInfo() {
//   const product = {};
//   const productName = prompt("Mahsulot nomi?");
//   if (!productName || productName.length == 0 || productName == undefined) {
//     console.log("To'g'ri nom kiriting!");
//   }

//   product.name = productName;

//   const productWeight = +prompt("Mahsulot miqdori?");
//   if (isNaN(productWeight)) {
//     console.log("To'g'ri moqdorini to'g'ri kiriting!");
//   }


//   product.weight = productWeight;

//   const productPrice = +prompt("Mahsulot narxi?");
//   if (isNaN(productPrice)) {
//     console.log("To'g'ri narxini to'g'ri kiriting!");
//   }

//   product.price = productPrice;

//   return product;
// }

// function productCalc(callback) {
//   alert(`Assalomu alaykum Bizning shopimizga hush kelibsiz:)`);
//   const userName = prompt("Ismingiz?");

//   const products = [];
//   const confirmation = confirm(`${userName} Siz mahsulot olishni hohlaysizmi?`);

//   if (confirmation) {
//     const product = callback();
//     products.push(product);
//      confirmation = confirm("Yana mahsulot qoshmoqchimisiz?");  //shu qoshildi
//   }
// }


// let total = 0;
// console.log(`${userName} siz quyidagi mahsulotlarni oldingiz:`);{
// products.forEach((product, index) => {
//   const productTotal = product.weight * product.price;
//   total += productTotal;
//   console.log(
//     `${index + 1}. ${product.name} - ${product.weight} x ${product.price} = ${productTotal} so'm`
//   );
// });

// console.log(`Umumiy: ${total} so'm`);
// alert(`Rahmat, ${userName}! Sizning umumiy xaridingiz: ${total} so'm`);
// }




// productCalc(getInfo);



// function getInfo() {
//   const product = {};

//   const productName = prompt("Mahsulot nomi?");
//   if (!productName || productName.length === 0) {
//     alert("To'g'ri nom kiriting!");
//     return getInfo(); 
//   }
//   product.name = productName;

//   const productWeight = +prompt("Mahsulot miqdori?");
//   if (isNaN(productWeight) || productWeight <= 0) {
//     alert("To'g'ri miqdorni kiriting!");
//     return getInfo();
//   }
//   product.weight = productWeight;

//   const productPrice = +prompt("Mahsulot narxi?");
//   if (isNaN(productPrice) || productPrice <= 0) {
//     alert("To'g'ri narxni kiriting!");
//     return getInfo();
//   }
//   product.price = productPrice;

//   return product;
// }

// function productCalc(callback) {
//   alert("Assalomu alaykum! Bizning dokonimizga xush kelibsiz :)");

//   const userName = prompt("Ismingiz?");
//   const products = [];

//   let confirmation = confirm(`${userName}, siz mahsulot olishni xohlaysizmi?`);

//   while (confirmation) {
//     const product = callback();
//     products.push(product);
//     confirmation = confirm("Yana mahsulot qoshmoqchimisiz?");
//   }

  
//   let total = 0;
//   console.log(`${userName} siz quyidagi mahsulotlarni oldingiz:`);
  
//   products.forEach((product, index) => {
//     const productTotal = product.weight * product.price;
//     total += productTotal;
//     console.log(
//       `${index + 1}. ${product.name} - ${product.weight} x ${product.price} = ${productTotal} so'm`
//     );
//   });

//   console.log(`Umumiy: ${total} so'm`);
//   alert(`Rahmat, ${userName}! Sizning umumiy xaridingiz: ${total} so'm`);
// }

// productCalc(getInfo);


let text = prompt("Matn kiriting");
let encoded = [];

for (let i = 0; i < text.length; i++) {
  encoded.push(text.charCodeAt(i)); 
}
console.log("kod ASCI da):", encoded.join(" "));
let num = parseInt(prompt("1 dan 100 gacha son kiriting:"));
if (!isNaN(num) && num >= 1 && num <= 9) {
  let words = text.split(" "); 
  if (num <= words.length) {
    alert("Soz #" + num + ": " + words[num - 1]);
  } else {
    alert("Bunday raqamdagi soz yoq!");
  }
}else {
  alert("Notogri son kiritildi!");
}
let decoded = "";
for (let i = 0; i < encoded.length; i++) {
  decoded += String.fromCharCode(encoded[i]); 
}
console.log("Decode (matn):", decoded);










