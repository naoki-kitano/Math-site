export type Repayment={initial:number;percent:number;payment:number};
export function repaymentYear({initial,percent,payment}:Repayment){
 const fixed=100*payment/percent;
 const interest=initial*percent/100;
 const afterInterest=initial+interest;
 const end=afterInterest-payment;
 const before=fixed-initial,after=fixed-end;
 // Use whole yen only in the one-year illustration. This does not round
 // interest or yearly balances in the n-year calculation.
 if(!(initial>0&&payment>interest&&end>0&&percent>0&&
    Number.isInteger(fixed)&&Number.isInteger(interest)))throw Error("Unsupported one-year example");
 return {fixed,afterInterest,end,before,after};
}
export type Deposit={years:number;percent:number;payment:number};
export type BalanceTask={kind:"loan"}&Repayment | {kind:"saving"}&Deposit;
export const growth=(percent:number)=>(100+percent)/100;
