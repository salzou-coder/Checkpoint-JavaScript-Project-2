// STRING MANIPULATION FUNCTIONS

// 1. Reverse a String
function reverseString(str) {
  var reversed = "";
  for (var i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
  }
  return reversed;
}

// 2. Count Characters
function countCharacters(str) {
  var count = 0;
  for (var i = 0; i < str.length; i++) {
    count++;
  }
  return count;
}

// 3. Capitalize Words
function capitalizeWords(sentence) {
  var words = sentence.split(" ");
  var result = [];

  for (var i = 0; i < words.length; i++) {
    var word = words[i];
    var capitalizedWord =
      word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    result.push(capitalizedWord);
  }

  return result.join(" ");
}

// ARRAY FUNCTIONS

// 4. Find Maximum
function findMaximum(arr) {
  var max = arr[0];
  for (var i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
    }
  }
  return max;
}

// 5. Find Minimum
function findMinimum(arr) {
  var min = arr[0];
  for (var i = 1; i < arr.length; i++) {
    if (arr[i] < min) {
      min = arr[i];
    }
  }
  return min;
}

// 6. Sum of Array
function sumArray(arr) {
  var sum = 0;
  for (var i = 0; i < arr.length; i++) {
    sum += arr[i];
  }
  return sum;
}

// 7. Filter Array
function filterArray(arr, condition) {
  var filtered = [];
  for (var i = 0; i < arr.length; i++) {
    if (condition(arr[i])) {
      filtered.push(arr[i]);
    }
  }
  return filtered;
}

// MATHEMATICAL FUNCTIONS

// 8. Factorial
function factorial(n) {
  if (n === 0 || n === 1) return 1;

  var result = 1;
  for (var i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}

// 9. Prime Number Check
function isPrime(num) {
  if (num <= 1) return false;
  if (num === 2) return true;
  if (num % 2 === 0) return false;

  for (var i = 3; i <= Math.sqrt(num); i += 2) {
    if (num % i === 0) {
      return false;
    }
  }
  return true;
}

// 10. Fibonacci Sequence
function fibonacci(n) {
  if (n <= 0) return [];
  if (n === 1) return [0];
  if (n === 2) return [0, 1];

  var fib = [0, 1];
  for (var i = 2; i < n; i++) {
    fib[i] = fib[i - 1] + fib[i - 2];
  }
  return fib;
}
