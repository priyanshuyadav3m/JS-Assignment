JS-Assignment: Fundamentals of Web Design

Course: CSE 106 
Author: Priyanshu Yadav
Institution: South Asian University

Overview
This repository contains the plain JavaScript solutions for Assignment 4. The assignment focuses on logic, loops, conditionals, and mathematical operations using prompt() for input and alert() for output.

Question 1: Digit Gatekeeper 
Approach: The program iterates through all integers from $L$ to $R$ inclusive. For each integer, it first checks if it is divisible by $K$. If true, it converts the number to a string to ensure it does not contain the character '0'. It then calculates the sum of the digits and uses an optimized trial-division helper function to check if this sum is a prime number. If all conditions are met, a counter is incremented.
Time Complexity: O((R - L) * d), where $d$ is the number of digits (at most 6). The prime check operates on the sum of digits (max 54), making it run in O(1) time relative to the input bounds. Overall complexity is effectively O(N) where N is the range.
Space Complexity: O(d) to store the string representation of the current number.

Question 2: Roll-Seed Lock Approach: The logic runs a loop exactly 3 times. In each iteration, it checks if the current number is even or odd, applying the respective mathematical transformation using the provided seed. After three iterations, the final number is validated to ensure it falls within the [100, 999] range. Finally, it converts the number to a string to verify if the character at index 1 (the middle digit) matches the seed.
Time Complexity: O(1), as the loop always runs exactly 3 times regardless of input size.
Space Complexity: O(1), since only a few numeric variables and a small string are stored.

Question 3: Mirror Corridor Approach: A loop iterates a variable X from 0 up to 100,000. In each iteration, the sum of N + X is evaluated. If the sum is perfectly divisible by K, the sum is converted to a string, reversed, and compared to its original string form to check if it is a palindrome. The loop breaks early upon finding the first valid X.If the loop finishes without finding a match, the default value of -1 is returned.
Time Complexity: O(M*d)where M is the search limit (100,000) and d is the number of digits in N+X (at most 7) used for the palindrome string reversal.
Space Complexity: O(d) for creating strings and arrays during the palindrome check.

Question 4: Fare Calculator Approach: The fare calculation follows a sequential set of conditional updates. It begins with the initial base fare plus the distance multiplier. It then applies a flat penalty if the user is late , adds a 10% percentage surcharge (calculated using Math.floor()) for long distances , and adjusts the fare up or down based on whether the seed is even or odd. The final step uses Math.ceil() to round the total fare up to the nearest multiple of 5.
Time Complexity: O(1), as there are no loops and the operations are purely arithmetic.
Space Complexity: O(1).

Question 5: Skipping Numbers Approach: A while loop is used to continuously increment a counter m. Before adding m to a running sum, a modulo operation checks if m is a multiple of (seed + 2). If it is not, it is added to the total. The loop terminates as soon as the sum is strictly greater than or equal to N.
Time Complexity: O(sqrt{N}), because the sum of the first $m$ integers grows quadratically (approx frac{m^2}{2}).
Space Complexity: O(1).

Question 6: Contest Score Judge Approach: The initial score is calculated using the algebraic formula combining correct, partially correct, and wrong answers. A conditional check clamps the score to 0 if it dips into the negatives. A second check penalizes the score by 10 points if the total number of answers exceeds 50. A ternary operator is then used to assign either a "PASS" or "FAIL" string based on the 60-point threshold.
Time Complexity: O(1), executed using fixed arithmetic and basic conditional statements.
Space Complexity: O(1).