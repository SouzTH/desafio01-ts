export abstract class DioAccount {
  
  private  readonly name: string
  private readonly accountNumber: number
  protected balance: number = 0
  private status: boolean = true

  constructor(name: string, accountNumber: number){
    this.name = name
    this.accountNumber = accountNumber
  }

  getAccountNumber = (): number => {
    return this.accountNumber
  }

  setStatus = (status: boolean): void => {
    this.status = status
  }

  getName = (): string => {
    return this.name
  }

  deposit = (depositValue: number): void => {
    if(this.validateStatus() === true && depositValue > 0){
      this.balance += depositValue
      console.log('Voce depositou R$', depositValue)
    }
  }

  getBalance = (): void => {
    console.log('Seu saldo é: R$', this.balance)
  }
  
  withdraw = (withdrawValue: number): void => {
    if(this.validateStatus() === true && this.balance >= withdrawValue){
      this.balance -= withdrawValue
    }
    console.log('Voce sacou R$', withdrawValue)
  }

  protected validateStatus = (): boolean => {
    if (this.status) {
      return this.status
    }

    throw new Error('Conta inválida')
  }
}
