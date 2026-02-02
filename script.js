function isPalindrome(string) {
  const reversedString = string.split("").reverse().join("");
  return string === reversedString;
}       
let testString = "madam";
console.log(isPalindrome(testString));
let testString2 = "hello";
console.log(isPalindrome(testString2)); 
let testString3 = "duvet";
console.log(isPalindrome(testString3));