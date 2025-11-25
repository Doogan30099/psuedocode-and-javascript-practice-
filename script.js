//problem 1
//add two numbers and return the sum
// inputs are numbers   output is the sum 

//input a( number ), b( number )
//output ( number ) the sum of a and b 

// pseudocode
// 1.create variable called sum set to 0
// 2. set sum to a plus b 
// 3. return sum  


const add = (num1, num2) => {
    let sum = num1 + num2;
    return sum 
}

console.log(add(5 ,7))

//problem 2
// return a greeting message, if no name is privided use friend

// input = name(string)
//output = (string ) greeting message

// 1. check to see if there is a name or if there is an empty string
// 2. If dont have a name , return hello friend 
// 3. else return Hello 'name'

const greetUser = (name) => (!name) ? `Hello Friend` : `Hello ${name}`;


console.log(greetUser("Pj"));

//problem 3 

// Given an array of numbers , return the largest number 

// Input = ( array ) arrOfNumbers
//output = ( number ) largest number 

//1. Loop thru the array 
//2. 


const numbers = [5,9,3,7,8]

const getLargest = numbers => Math.max.apply(null,numbers)

console.log(getLargest(numbers));

//problem 4

// return how many vowels are in a string, ignore case
//0. make a variable of vowels to check against 
//1.make the string all lowercase
//2. loop over string 
//3. check for vowels('aeiou')
//4. return vowels


const letters = "Hello"

function countVowels(str) {
  const vowels = "aeiou";
  let count = 0;
  for (let char of str.toLowerCase()) {
    if (vowels.includes(char)) {
      count++;
    }
  }
  return count;
}

console.log(countVowels(letters))


//problem 5
//given a strign , reurn the first unique character 


//input = ( string ) text 

//output = ( char ) first unique letter 

function firstUniqueCharacter(text) {
  const freq = text.split('').reduce((a,c) => {
    a[c] = (a[c] || 0) + 1
    return a
  }, {})

  for (let char of text) {
    if (freq[char] === 1) return char
  }
    
  return null
};