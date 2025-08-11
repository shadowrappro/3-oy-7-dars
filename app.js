// ================================
//        OSON MASALALAR (7 ta)
// ================================

// 1-masala
// Berilgan arrayga bitta qiymat qo‘shing.
// Foydalanish: push()
function addToEnd(arr, value) {
  arr.push(value);
  return arr
}

let arr1 = [1,2,3,4,5];

// console.log(addToEnd(arr1, 6));

// 2-masala
// Arrayning oxirgi elementini olib tashlang.
// Foydalanish: pop()
function removeLast(arr) {
  arr2.pop();
  return arr2;
};

let arr2 = [1,2,3,4,5,7];

// console.log(removeLast(arr2));

// 3-masala
// Array boshiga yangi element qo‘shing.
// Foydalanish: unshift()
function addToStart(arr, value) {
  arr.unshift(value);
  return arr;
}

let arr3 = [1,2,3,4,5];

// console.log(addToStart(arr3, 0));

// 4-masala
// Arrayning birinchi elementini olib tashlang.
// Foydalanish: shift()
function removeFirst(arr) {
  arr4.shift();
  return arr4;
}

let arr4 = [0,1,2,3,4,5];

// console.log(removeFirst(arr4));

// 5-masala
// Stringdagi bo‘sh joylarni olib tashlang.
// Foydalanish: trim()
function cleanString(str) {
  // Tarash-tarash, tozalab tashlang ✂️
}

// 6-masala
// Berilgan string katta harflarga o‘tkazilsin.
// Foydalanish: toUpperCase()
function shout(str) {
  return str.toUpperCase();
};

let str = "mirzo ulug'bek";

// console.log(shout(str));

// 7-masala
// Massivda qiymat bor-yo‘qligini tekshiring.
// Foydalanish: includes()
function hasValue(arr, value) {
  return arr.includes(value)
}

let fruits = ["dragon", "strawberry", "apple", "banana"];

// console.log(hasValue(fruits, "painapple"));
// console.log(hasValue(fruits, "apple"));

// ================================
//     O‘RTACHA DARAJADAGI MASALALAR (7 ta)
// ================================

// 8-masala
// Berilgan so‘z "a" harfi bilan boshlanishini tekshiring.
// Foydalanish: startsWith()
function startsWithA(str) {
  return str.startsWith("a");
}

let word = "alyor";
let word2 = "botir";

// console.log(startsWithA(word));
// console.log(startsWithA(word2));

// 9-masala
// Berilgan array ichida "apple" borligini aniqlang.
// Foydalanish: includes()
function containsApple(arr) {
  return arr.includes("apple")
}

// console.log(containsApple(fruits));

// 10-masala
// Object ichidagi barcha kalitlarni arrayga aylantiring.
// Foydalanish: Object.keys()
// Object ichidagi barcha kalitlarni arrayga aylantirish
function getKeys(obj) {
  return Object.keys(obj);
}

let user = {
  name: "Botirjon",
  age: 18,
  city: "Andijon"
};

// console.log(getKeys(user));

// 11-masala
// Object ichidagi barcha qiymatlarni arrayga o‘tkazing.
// Foydalanish: Object.values()
function getValues(obj) {
  return Object.values(obj);
}

// console.log(getValues(user));

// 12-masala
// String ichidagi barcha bo‘sh joylarni olib tashlang.
// Foydalanish: replaceAll(" ", "")
function removeSpaces(str) {
  // Joy yo‘q, harf ko‘p! 🔡
}

// 13-masala
// Arrayning teskari ko‘rinishini qaytaring.
// Foydalanish: reverse()
function reverseArray(arr) {
  return arr.reverse()
}

let arr13 = ["n","o","j","r","i","t","o","B"];

// console.log(reverseArray(arr13));

// 14-masala
// Object.entries orqali objectni key-value arrayga aylantiring.
// Foydalanish: Object.entries()
function objectToEntries(obj) {
  return Object.entries(obj);
}

// console.log(objectToEntries(user));

// ================================
//         QIYIN MASALALAR (7 ta)
// ================================

// 15-masala
// Object ichida "admin" degan key bormi?
// Foydalanish: hasOwnProperty()
function hasAdmin(obj) {
  return obj.hasOwnProperty("admin");
}

let usAdmin = {
  name: "Botirjon",
  age: 18,
  password: "89637007",
  admin: true,
};

// console.log(hasAdmin(usAdmin));

// 16-masala
// Stringning oxirgi 3 ta harfini ajrating.
// Foydalanish: slice()
function lastThree(str) {
  return str.slice(-3)
}

let str16 = "Botir";

// console.log(lastThree(str16));


// 17-masala
// Object.entries() + fromEntries() orqali object ichidagi "age" qiymatiga 1 qo‘shing.
function increaseAge(obj) {
  let entries = Object.entries(obj);

  for (let i = 0; i < entries.length; i++) {
    let key = entries[i][0];
    let value = entries[i][1];

    if (key === "age") {
      entries[i][1] = value + 1;
    }
  }

  return Object.fromEntries(entries);
}

// console.log(increaseAge(user));


// 18-masala
// Stringni ichidagi har bir bo‘shliqdan keyin vergul qo‘shing.
// Masalan: "salom dunyo" => "salom, dunyo"
function addComma(str) {
  return str.replaceAll(" ", ", ")
}

let str18 = "Salom dunyo nima gap bo'lyaptimi";

// console.log(addComma(str18));

// 19-masala
// Massivda oxirgi bo‘lib qayerda "banana" turganini toping.
// Foydalanish: lastIndexOf()
function lastBananaIndex(arr) {
  return arr.lastIndexOf("banana")
}

// console.log(lastBananaIndex(fruits));

// 20-masala
// Massivda 2-dan 5-gacha bo‘lgan elementlarni kesib oling.
// Foydalanish: slice()
function sliceMiddle(arr) {
  return arr.slice(2, 5);
}

let numbers = [0, 1, 2, 3, 4, 5, 6, 7];
// console.log(sliceMiddle(numbers)); 

// 21-masala
// String ichida "javascript" so‘zini "JS" bilan almashtiring.
// Foydalanish: replaceAll()
function shortenJS(str) {
  return str.replaceAll("javascript", "JS");
}

// Matn, GPTdan olindi.
let matn = `
javascript dunyodagi eng mashhur dasturlash tillaridan biridir. 
Ko‘plab web dasturlar javascript yordamida yaratiladi, chunki javascript 
brauzerda bevosita ishlaydi. javascript’ning kuchli tomonlari — 
dinamik interfeyslar, interaktiv elementlar va tezkor ishlashidir. 
Frontend dasturlashda javascript, backend’da esa Node.js orqali javascript ishlatiladi. 
Bugungi kunda javascript kutubxonalari va freymvorklari juda ko‘p: 
React, Vue, Angular — bularning barchasi javascript asosida ishlaydi. 
Shuningdek, mobil ilovalar yaratishda ham javascript yordamga keladi. 
Qisqasi, javascript — zamonaviy dasturchining ajralmas qurolidir!
` 
// Matn, GPTdan olindi.

console.log(shortenJS(matn));
