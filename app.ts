import { CompanyAccount } from './class/CompanyAccount'
import { DepositFeeAccount } from './class/depositFeeAccount'
import { PeopleAccount } from './class/PeopleAccount'


const peopleAccount: PeopleAccount = new PeopleAccount(1, 'Nath', 10)
console.log('---------------------------------------------------------------------------------------------------------------------------------------------\n')
console.log(peopleAccount)
peopleAccount.deposit(1000)
peopleAccount.getBalance()
peopleAccount.withdraw(500)
peopleAccount.getBalance()
console.log('---------------------------------------------------------------------------------------------------------------------------------------------\n')

const companyAccount: CompanyAccount = new CompanyAccount('DIO', 20)
console.log('---------------------------------------------------------------------------------------------------------------------------------------------\n')
console.log(companyAccount)
companyAccount.deposit(2000)
companyAccount.getBalance()
companyAccount.getLoan(5000)
companyAccount.getBalance()
companyAccount.withdraw(1000)   
companyAccount.getBalance()
console.log('---------------------------------------------------------------------------------------------------------------------------------------------\n')      

const depositFeeAccount: DepositFeeAccount = new DepositFeeAccount('DIO', 30)
console.log('---------------------------------------------------------------------------------------------------------------------------------------------\n')
console.log(depositFeeAccount)
depositFeeAccount.deposit(3000)
depositFeeAccount.getBalance()
depositFeeAccount.withdraw(1000)
depositFeeAccount.getBalance()  
depositFeeAccount.deposit(500)
depositFeeAccount.getBalance()  
console.log('---------------------------------------------------------------------------------------------------------------------------------------------\n')