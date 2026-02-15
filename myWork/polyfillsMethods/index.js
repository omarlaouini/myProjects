"use strict";
/*
//myMap implementation with ai help

const newArr = arr.map((val, i, arr) => {
i  //   console.log(val);
  //   console.log(i);
  //   console.log(arr);
  return val + 1;
  });
  console.log(newArr);
Array.prototype.myMap = function (callbackfn, thisarg) {
  if (typeof callbackfn !== "function") {
    throw new Error("fuck you bitch");
  }
  const result = [];
  for (let i = 0; i < this.length; i++) {
    result.push(callbackfn.call(thisarg, this[i], i, this));
  }
  return result;
  };
console.log(Array.prototype);
const myArr = arr.myMap((a, b, c) => {
  return a * 2;
});
console.log(myArr);


//myFilter implementation on my own:


Array.prototype.myFilter = function (cbf, thisarg) {
  if (typeof cbf !== "function") {
    throw new TypeError(cbf + " is not a function");
    }
    const result = [];
    for (let i = 0; i < this.length; i++) {
    const tmp = cbf.call(thisarg, this[i], i, this);
    if (tmp) {
      result.push(this[i]);
    }
  }
  return result;
  };
const myArr2 = arr.myFilter((x, y) => y > 2);
console.log(myArr2);


//myReduce implementation :
const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

Array.prototype.myReduce = function (callback, initialValue) {
  if (typeof callback !== "function") {
    throw new TypeError(callback + " is not a function");
  }
  if (this.length === 0 && initialValue === undefined) {
    throw new TypeError("Reduce of empty array with no initial value");
  }
  let accumulator;
  let startIndex;
  if (initialValue !== undefined) {
    accumulator = initialValue;
    startIndex = 0;
  } else {
    accumulator = this[0];
    startIndex = 1;
  }
  for (let i = startIndex; i < this.length; i++) {
    if (i in this) {
      accumulator = callback(accumulator, this[i], i, this);
    }
  }
  return accumulator;
};

// const a = arr.reduce((acc, curr, i, arr) => {
//   console.log(acc, curr, i, arr);
//   return acc * curr;
// }, 1);

const b = arr.myReduce((acc, curr) => {
  return acc + curr;
});
console.log(b);
*/
