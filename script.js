// "use strict";

// const price = Number(prompt("Enter the price of product"));
// const amount = Number(prompt("Enter the amount of product"));
// const delivery = Number(
//   prompt(
//     "Enter your delivery method \n1 - by yourself \n2 - by Nova Poshta \n3 - by courier",
//   ),
// );

// if (
//   Number.isNaN(price) ||
//   Number.isNaN(amount) ||
//   Number.isNaN(delivery) ||
//   price <= 0 ||
//   amount <= 0 ||
//   delivery <= 0 ||
//   delivery >= 4
// ) {
//   alert("You entered wrong data, try again");
// } else {
//   const resultPrice = price * amount;
//   let check = resultPrice;
//   const smallDiscount = 0.03;
//   const bigDiscount = 0.05;
//   let yourDiscount = "";
//   let deliveryMethod = "";
//   let deliveryPrice = 0;

//   if (resultPrice >= 800) {
//     check *= 1 - bigDiscount;
//     yourDiscount = `${bigDiscount * 100}%`;
//   } else if (resultPrice >= 500) {
//     check *= 1 - smallDiscount;
//     yourDiscount = `${smallDiscount * 100}%`;
//   } else {
//     yourDiscount = "0%";
//   }

//   if (delivery === 1) {
//     deliveryMethod = "By yourself";
//   } else if (delivery === 2) {
//     deliveryMethod = "By Nova Poshta";
//     deliveryPrice = 100;
//   } else {
//     deliveryMethod = "By Courier";
//     deliveryPrice = 150;
//   }

//   if (check > 1000) {
//     deliveryPrice = 0;
//   }

//   check += deliveryPrice;

//   alert(
//     `Your order: \n Full price: ${resultPrice} \n Delivery Method: ${deliveryMethod} \n Delivery price: ${deliveryPrice} \n Discount: ${yourDiscount} \n Result: ${check}`,
//   );
// }

// const yourName = prompt("Enter your name:");
// const yourSurname = prompt("Enter your surname:");
// const speciality = prompt("Enter your speciality");
// const course = Number(prompt("Enter your course:"));
// const avgMark = Number(prompt("Enter your average mark"));
// let isStudent = true;
// let hasPaid = false;
// let isMentor = true;
// const coursePercentage = 100;

// let studentProfile = `Student profile \n Initials: ${yourName} ${yourSurname} \n Speciality: ${speciality} \n Course: ${course} \n Average: ${avgMark} \n Course %: ${coursePercentage}%`;

// if (coursePercentage === 100) {
//   alert(studentProfile + `\nAnd, ${yourName}, you can pick up the certificate`);
// } else {
//   alert(
//     studentProfile +
//       `\n${yourName}, only ${100 - coursePercentage}% left to get your certificate!`,
//   );
// }

// alert(
//   `Name: ${typeof yourName} \nSurname: ${typeof yourSurname} \nSpeciality: ${typeof speciality} \nCourse: ${typeof course} \nAverage: ${typeof avgMark}`,
// );

// let message = `You: isStudent: ${isStudent} \nhasPaid: ${hasPaid} \nisMentor: ${isMentor}`;

// if ((isStudent && hasPaid) || isMentor) {
//   alert(message + "\nAnd you have access to course");
// } else {
//   alert(message + "\nAnd you have NO access to course");
// }

const drinkChoice = Number(
  prompt(
    "Select one of the following drinks: \n1 - Tea (50 UAH) \n2 - Coffee (70 UAH) \n3 - Juice (60 UAH) \n4 - Water (30 UAH)",
  ),
);

let drinkName = "";
let drinkPrice = 0;
let manyDrinksPrice = 0;

switch (drinkChoice) {
  case 1:
    drinkName = "Tea";
    drinkPrice = 50;
    break;
  case 2:
    drinkName = "Coffee";
    drinkPrice = 70;
    break;
  case 3:
    drinkName = "Juice";
    drinkPrice = 60;
    break;
  case 4:
    drinkName = "Water";
    drinkPrice = 30;
    break;
  default:
    alert("You entered a WRONG value!!!");
}

if (drinkPrice > 0) {
  let size = prompt(
    "Which size do you want? \nS - x1 size (default), \nM - x1.15 size (+15 UAH) \nL - x1.3 size (+30 UAH)",
  );

  switch (size) {
    case "S":
      drinkPrice *= 1;
      break;
    case "M":
      drinkPrice += 15;
      break;
    case "L":
      drinkPrice += 30;
      break;
    default:
      size = "S";
      drinkPrice *= 1;
  }

  let amount = Number(prompt("How many drinks are you wanna buy?"));

  if (Number.isNaN(amount) || amount <= 0) {
    alert("You wrote wrong amount data");
    amount = 1;
  }
  manyDrinksPrice = drinkPrice * amount;

  alert(
    `Your order: \n Drink: ${drinkName} \n Price: ${drinkPrice} \n Size: ${size} \n Amount: ${amount} \n Price for one: ${drinkPrice} \n To be paid: ${manyDrinksPrice}`,
  );
}
