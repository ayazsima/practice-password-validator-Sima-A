/* The password must be at least 8 characters long.
● The password must contain at least one uppercase letter.
● The password must contain at least one number.
● If the password does not meet all the requirements, the program should
keep asking the user for a new password until they provide a valid one.

Your application should:
● Use readlineSync.question() to prompt a user for input.
● Prompt a user to enter a password.
● Loop through the password to ensure that it meets the password
requirements, using the appropriate iteration statement(s) to do so. Make
sure you consider how iteration affects top-to-bottom execution of your code
and when a while or do-while loop would be more appropriate.
● Return one of the following statements:
○ If the password meets the requirements, a statement to let the user
know they have been successful
○ If the password does NOT meet the requirements, a statement to let
the user know their password does not meet the requirements */

const input = require("readline-sync");

let success = false;

do {
  let password = input.question('Enter a password: ');  

  let hasUppercase = false;
  let hasEightCharacters = false; 
  let hasNumber = false; 

  if (password.length >= 8) {
    hasEightCharacters = true; 
  }

  for (let char of password) {
    if (char >= 'A' && char <= 'Z') {
      hasUppercase = true;
    }
    if (char >= '0' && char <= '9') {
      hasNumber = true;
    }
  }

  if (hasUppercase && hasNumber && hasEightCharacters) {
    success = true; 
    console.log("Your password is created successfully");
  } else {
    console.log("Please make sure your password has at least 8 characters, one uppercase letter, and one number");
  }

} while (!success);