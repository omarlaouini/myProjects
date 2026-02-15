"use strict";
const deepclone = function (item) {
  if (typeof item === null) {
    return item;
  }
  if (typeof item !== "object") {
    return item;
  }
  if (item instanceof Date) {
    return new Date(item.getTime());
  }
  if (Array.isArray(item)) {
    const newArray = [];
    for (let i = 0; i < item.length; i++) {
      newArray.push(deepclone(item[i]));
    }
    return newArray;
  }
  const newObject = {};

  // Loop through every key in the object
  for (let key in item) {
    if (item.hasOwnProperty(key)) {
      // RECURSION: Call deepClone again on the value
      // This ensures that if item[key] is ANOTHER object, we clone that too.
      newObject[key] = deepclone(item[key]);
    }
  }

  return newObject;
};
const a = { a: 1, b: 2 };
const b = deepclone(a);
a.a = "d";
console.log(a, b);
