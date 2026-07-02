const form = document.getElementById("transactionForm");
const title = document.getElementById("title");
const amount = document.getElementById("amount");
const date = document.getElementById("date");
const category = document.getElementById("category");

const incomeBtn = document.querySelector(".incomeBtn");
const expenseBtn = document.querySelector(".expenseBtn");

const transactionList = document.querySelector(".transactionList");

const totalBalance = document.getElementById("totalBalance");
const totalIncome = document.getElementById("totalIncome");
const totalExpense = document.getElementById("totalExpense");
const totalTransaction = document.getElementById("totalTransaction");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

let transactionType = "income";
incomeBtn.addEventListener("click", function () {
    transactionType = "income";
    incomeBtn.style.opacity = "1";
    expenseBtn.style.opacity = ".5";
});

expenseBtn.addEventListener("click", function () {
    transactionType = "expense";
    expenseBtn.style.opacity = "1";
    incomeBtn.style.opacity = ".5";

});
form.addEventListener("submit", function (e) {

    e.preventDefault();
    if (
        title.value === "" ||
        amount.value === "" ||
        date.value === ""
    ) {
        alert("Please Fill All Fields");

        return;
    }

    const isDuplicate = transactions.some(function(item){

    return (
        item.title.toLowerCase() === title.value.toLowerCase() &&
        item.amount === Number(amount.value) &&
        item.date === date.value &&
        item.type === transactionType
    );

});

if(isDuplicate){

    alert("This transaction already exists!");

    return;

}

    const transaction = {

        id: Date.now(),
        title: title.value,
        amount: Number(amount.value),
        date: date.value,
        category: category.value,
        type: transactionType
    };

    transactions.push(transaction);

    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );
    displayTransactions();
    calculateData();
    form.reset();

    transactionType = "income";
incomeBtn.style.opacity = "1";
expenseBtn.style.opacity = ".5";

});
function displayTransactions() {
    transactionList.innerHTML = "";
    transactions.forEach(function (item) {
        const sign = item.type === "income" ? "+" : "-";
        const colorClass = item.type === "income" ? "income" : "expense";
        transactionList.innerHTML += `
        <div class="transactionItem">
            <div class="leftTransaction">
                <div class="icon"></div>
                <div>
                    <h4>${item.title}</h4>
                    <p>${item.date}</p>
                </div>
            </div>
            <div class="rightTransaction">
                <span class="${colorClass}">
                    ${sign} Rs. ${item.amount}
                </span>
                <button onclick="deleteTransaction(${item.id})">
                    🗑
                </button>
            </div>
        </div> `; });
}
function calculateData() {
    let income = 0;
    let expense = 0;
    transactions.forEach(function (item) {
        if (item.type === "income") {
            income += item.amount;
        } else {
            expense += item.amount;
        }
    });
    const balance = income - expense;
    totalIncome.textContent = "Rs. " + income;
    totalExpense.textContent = "Rs. " + expense;
    totalBalance.textContent = "Rs. " + balance;
    totalTransaction.textContent = transactions.length;

}

displayTransactions();

calculateData();
function deleteTransaction(id) {
    transactions = transactions.filter(function (item) {
        return item.id !== id;

    });
    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );

    displayTransactions();

    calculateData();

}