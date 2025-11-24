
function createBankAccount() {
    let balance = 0; 

    return {
        deposit: function (amount) {
            balance += amount;
            console.log("Deposited: " + amount);
            console.log("Current Balance: " + balance);
        },
        withdraw: function (amount) {
            if (amount > balance) {
                console.log("Insufficient balance");
            } else {
                balance -= amount;
                console.log("Withdrawn: " + amount);
                console.log("Current Balance: " + balance);
            }
        },
        getBalance: function () {
            console.log("Current Balance: " + balance);
        }
    };
}


const account = createBankAccount();

account.deposit(500);  
account.deposit(200);  
account.withdraw(400);  
account.getBalance();   

console.log(account.balance); 