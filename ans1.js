function createBankAccount(ownerName, initialBalance) {
    balance = initialBalance
    transaction = []

    return {
        deposit(amount) {
            balance += amount
            transaction.push('`${amount}` deposited')
        },
        withdraw(amount) {
            if(balance >= amount) {
                transaction.push('`${amount}` withdrawn')
                balance -= amount
            }
            else {
                return("Insufficient Balance");
            }
        },
        getBalance() {
            return balance
        },
        getStatement() {
            return transaction
        }
    }
}

const account = createBankAccount("Mrinal", 5000);

account.deposit(2000);
account.withdraw(1000);

console.log(account.getBalance());