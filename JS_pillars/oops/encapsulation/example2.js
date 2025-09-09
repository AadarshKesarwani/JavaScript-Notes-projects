class BankAccount {
  #balance;  // private property (data hiding)

  constructor(owner, balance) {
    this.owner = owner;
    this.#balance = balance;  // encapsulated data
  }

  // public method to get balance
  getBalance() {
    return this.#balance;
  }

  // public method to deposit money
  deposit(amount) {
    if (amount > 0) {
      this.#balance += amount;
      console.log(`Deposited ${amount}. New Balance: ${this.#balance}`);
    } else {
      console.log("Invalid deposit amount");
    }
  }

  // public method to withdraw money
  withdraw(amount) {
    if (amount > 0 && amount <= this.#balance) {
      this.#balance -= amount;
      console.log(`Withdrawn ${amount}. Remaining Balance: ${this.#balance}`);
    } else {
      console.log("Invalid withdraw amount");
    }
  }
}

// Use class
const account = new BankAccount("Aadarsh", 5000);
console.log(account.owner);     // ✅ Accessible
console.log(account.getBalance()); // ✅ Accessible through method
// console.log(account.#balance);   // ❌ ERROR: Private field can't be accessed

account.deposit(2000);  // ✅ Valid
account.withdraw(1000); // ✅ Valid
