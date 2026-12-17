import {DioAccount} from "./DioAccount";

export class DepositFeeAccount extends DioAccount {
    constructor(name: string, accountNumber:number){
        super(name, accountNumber)
    }

    override deposit = (depositValue: number): void => {
        if(this.validateStatus() === true && depositValue > 0){
            this.balance += depositValue + 10
        }
    }
}