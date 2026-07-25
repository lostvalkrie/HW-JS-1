"use strict";

const price = Number(prompt("Enter the price of product"));
const amount = Number(prompt("Enter the amount of product"));

if (Number.isNaN(price) || Number.isNaN(amount) || price <= 0 || amount <= 0) {
  alert("You entered wrong data, try again");
} else {
  const resultPrice = price * amount;
  let check = resultPrice;
  const smallDiscount = 0.03;
  const bigDiscount = 0.05;
  let yourDiscount = "";

  if (resultPrice >= 800) {
    check *= 1 - bigDiscount;
    yourDiscount = `${bigDiscount * 100}%`;
  } else if (resultPrice >= 500) {
    check *= 1 - smallDiscount;
    yourDiscount = `${smallDiscount * 100}%`;
  } else {
    yourDiscount = "0%";
  }

  alert(
    `Your order: \n Full price: ${resultPrice} \n Discount: ${yourDiscount} \n Result: ${check}`,
  );
}
