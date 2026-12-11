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
    if (current.amount > largestExpense.amount) largestExpense = current;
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