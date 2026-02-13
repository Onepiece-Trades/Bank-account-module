/*
    Initial Balance(function) that returns an object with methods:
    Deposit(amount)
    Withdraw(amount)
    Get Balance--prevent withradrawing more than the balance
                --Use closures to keep Balance inaccesible from outside(inner function)
*/

 function createBankAccount(initialBalance) {
     if(initialBalance === undefined){
          initialBalance = 0;
     };
     let balance = initialBalance
     let transactions = []     


return{
     

//deposit function
     deposit:function(amount){
          
          if (amount <= 0) {
               //alert("Amount must be more than 0!");
               return; // Stop here if bad amount
          } else {
               console.log(amount);
                balance = (amount + balance);
               transactions.push("Deposited " + amount);  
          }   
     },
   
//withdraw function
     withdraw:function(amount){
           
          if (amount > balance || amount <= 0) {
               //alert("Amount should not exceed current balance")
               return; // Stop here if bad amount
          } else {
               console.log(amount);
                balance = (balance - amount);
               transactions.push("A withdrawal of " + amount + " has been completed");
          } 
          
     },
 
 //get balance
     getBalance:function() {
          return balance;
          
     },
     transactionHistory: function() {
     return transactions.slice();   // returns a new array copy
    // or: return [...transactions];
    // or: return transactions.concat();
}       
}
 };

//console test:
     // const acc = createBankAccount(100);
     // console.log(acc);

     // console.log(typeof acc.deposit);     // "function"
     // console.log(typeof acc.withdraw);    // "function"
     // console.log(typeof acc.getBalance);  // "function"
  const acc = createBankAccount(100);
acc.deposit(50);
acc.withdraw(20);
console.log(acc.transactionHistory()); 