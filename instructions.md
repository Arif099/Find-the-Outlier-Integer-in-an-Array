Objective:
In this coding exercise, you will create a JavaScript function that takes an array of integers as input. The array is either entirely comprised of odd integers or even integers except for a single integer N (called "outlier"). Your task is to find and return this outlier integer.

For example, after implementing the function, you should be able to produce the following output:

```js
findOutlier([2, 4, 0, 100, 4, 11, 2602, 36])  ->  11 (the only odd number)
findOutlier([160, 3, 1719, 19, 11, 13, -21]) ->  160 (the only even number)
```

<details>
<summary>Hints</summary>

1. Create a function `findOutlier(numbers)` that accepts an array of integers as an argument.
2. Initialize two arrays, `evens` and `odds`, to store the even and odd numbers found in the input array.
3. Iterate through the input `numbers` array using a for loop or the `.forEach()` method. For each number, check if it is even or odd, and add it to the corresponding `evens` or `odds` array.
4. After the loop, use a conditional statement to decide whether to return the only element of the `evens` array or the `odds` array. If the length of `evens` is 1, return the element from `evens`; otherwise, return the element from `odds`.
5. Call the function with different input arrays and log the results using template literals.

</details>