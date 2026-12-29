const prices = [12, 45, 8, 30];
let highest = prices[0];

for( const price of prices){
  if(price > highest){
    highest = price;
  }
}

console.log(highest);

console.log('--------------------');
const numbers = [5, 12, 20, 7, 3]; //how many numbers are greater than 6
let greater = 0;

for(const number of numbers){
  if(number > 6){
    greater++;
  }
}
//console.log("there are " + greater + " numbers greater than 6")
//template literal (backlick)
console.log(`there are ${greater} numbers greaters than 6`);

function countGreaterThan(list, limit){
  let count = 0;

  for(const item of list){
    if(item > limit){
      count++;
    }
  }
  return count;
}
console.log("--------------------")
console.log(countGreaterThan([5, 12, 20, 7, 3], 6));
console.log(countGreaterThan([5, 12, 20, 7, 3], 10));

console.log("--------------------")
function sumEvenNumbers(numbers){
  let sum = 0;
  for(const item of numbers){
    if(item % 2 == 0){
      sum += item;
    }
  }
  return sum;
}

console.log(sumEvenNumbers([5, 12, 20, 7, 3]));
console.log("--------------------")

function findLargest(list){
  if(list.length === 0){
    return null;
  }
  let largest = list[0];

  for(const item of list){
    if(item > largest){
      largest = item;
    }
  }

  return largest;
}
console.log(findLargest([5, 12, 20, 7, 3]));
console.log(findLargest([-8, -3, -15]));
console.log(findLargest([1, 21, 3, 10, 15, 80, 55, 13, 8]));
console.log(findLargest([]));
console.log('--------------------');

function findSmallest(list){
  if(list.length === 0){
    return null;
  }
  let smallest = list[0];
  for(const item of list){
    if(item < smallest){
      smallest = item;
    }
  }
  return smallest;
}

console.log(findSmallest([5, 12, 20, 7, 3]));
console.log(findSmallest([-8, -3, -15]));
console.log(findSmallest([1, 21, 3, 10, 15, 80, 55, 13, 8]));
console.log(findSmallest([]));















