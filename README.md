# Expense Summary

A JavaScript expense summary utility built as part of the [roadmap.sh JavaScript Foundations](https://roadmap.sh/projects/js-expense-summary) practice projects.

This project analyzes a list of expenses to calculate total spending, calculate category-wise totals, identify the largest expense, and generate a structured expense summary.

## Features

- Calculate the total amount spent across all expenses.
- Calculate spending for a specific category.
- Identify the largest expense.
- Return the complete expense object with the highest amount.
- Generate a structured expense summary.
- Handle empty expense arrays when finding the largest expense.
- Reuse smaller helper functions to avoid duplicating calculation logic.

## Functions

### 1. `calculateTotal(expenses)`

Iterates through the expenses array and calculates the total amount spent by adding the amount of every expense.

Returns the total spending.

### 2. `calculateCategoryTotal(expenses, category)`

Calculates the total amount spent in a specific category by checking each expense's category.

Returns `0` if no expenses match the given category.

### 3. `findLargestExpense(expenses)`

Finds and returns the complete expense object with the largest amount.

Returns `null` if the expenses array is empty.

### 4. `createExpenseSummary(expenses)`

Combines the smaller helper functions and returns an object containing:

- `total` – Total amount spent across all categories.
- `foodTotal` – Total spending on food.
- `transportTotal` – Total spending on transport.
- `largestExpense` – Complete expense object with the largest amount.

## Code

```javascript
const calculateTotal = (expenses) => {
  let total = 0;

  for (let i = 0; i < expenses.length; i++) {
    total += expenses[i].amount;
  }

  return total;
};

const calculateCategoryTotal = (expenses, category) => {
  let total = 0;

  expenses.forEach((expense) => {
    if (expense.category === category) {
      total += expense.amount;
    }
  });

  return total;
};

const findLargestExpense = (expenses) => {
  if (expenses.length === 0) return null;

  let largestExpense = expenses[0];

  for (let i = 1; i < expenses.length; i++) {
    let current = expenses[i];

    if (current.amount > largestExpense.amount) {
      largestExpense = current;
    }
  }

  return largestExpense;
};

const createExpenseSummary = (expenses) => {
  return {
    total: calculateTotal(expenses),
    foodTotal: calculateCategoryTotal(expenses, "food"),
    transportTotal: calculateCategoryTotal(expenses, "transport"),
    largestExpense: findLargestExpense(expenses),
  };
};

const expenses = [
  { id: 1, category: "food", amount: 24 },
  { id: 2, category: "transport", amount: 15 },
  { id: 3, category: "food", amount: 18 },
  { id: 4, category: "books", amount: 40 },
];

console.log(createExpenseSummary(expenses));
console.log(calculateCategoryTotal(expenses, "food"));
console.log(calculateCategoryTotal(expenses, "health"));
console.log(findLargestExpense(expenses));
```

## Expected Output

```javascript
{
  total: 97,
  foodTotal: 42,
  transportTotal: 15,
  largestExpense: { id: 4, category: "books", amount: 40 }
}

42

0

{ id: 4, category: "books", amount: 40 }
```

## How to Run

1. Clone the repository.
2. Navigate to the project directory.
3. Run the JavaScript file using Node.js.

```bash
node index.js
```

## Concepts Practiced

- JavaScript Functions
- Arrays of Objects
- `for` Loops
- `forEach()`
- Conditional Statements
- Comparison Operators
- Accumulator Pattern
- Finding Maximum Values
- Objects and Return Values
- Function Composition
- Separation of Responsibilities
- Edge Case Handling

## Project Reference

[roadmap.sh - Expense Summary](https://roadmap.sh/projects/js-expense-summary)

---

**Built with JavaScript**.
