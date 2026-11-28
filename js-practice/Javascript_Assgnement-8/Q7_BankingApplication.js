class BankAccount {
    #balance;

    constructor(initialBalance = 0) {
        if (!Number.isFinite(initialBalance) || initialBalance < 0) {
            throw new RangeError("Initial balance must be a non-negative number.");
        }
        this.#balance = initialBalance;
    }

    deposit(amount) {
        if (!Number.isFinite(amount) || amount <= 0) {
            throw new RangeError("Deposit amount must be greater than zero.");
        }
        this.#balance += amount;
        return this.getBalance();
    }

    withdraw(amount) {
        if (!Number.isFinite(amount) || amount <= 0) {
            throw new RangeError("Withdrawal amount must be greater than zero.");
        }
        if (amount > this.#balance) {
            throw new Error("Insufficient balance for this withdrawal.");
        }
        this.#balance -= amount;
        return this.getBalance();
    }

    getBalance() {
        return this.#balance;
    }
}

const account = new BankAccount(100);
console.log(`After depositing $50: $${account.deposit(50).toFixed(2)}`);
console.log(`After withdrawing $30: $${account.withdraw(30).toFixed(2)}`);

try {
    account.withdraw(200);
} catch (error) {
    console.error(`Withdrawal declined: ${error.message}`);
}

console.log(`Current balance: $${account.getBalance().toFixed(2)}`);
