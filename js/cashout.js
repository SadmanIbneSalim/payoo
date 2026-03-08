document.getElementById('withdraw-btn').addEventListener('click',function(){
    const inputPhone=document.getElementById('input-number');
    const number=inputPhone.value;

    if(number.length!='11'){
        alert('Invalid Number');
        return;
    }

    const inputAmount=document.getElementById('input-amount');
    const amount=inputAmount.value ;
    
    const mainBalance=document.getElementById('main-balance');
    let balance= mainBalance.innerText;
   
    
    const updatedBalance=Number(balance)-Number(amount);

    
    if(updatedBalance<0){
        alert('Invalid Amount');
        return;
        
    }

    const inputPin=document.getElementById('input-pin');
    const pin=inputPin.value;
    if(pin==="1234"){
        alert('cashout Successful');
        mainBalance.innerText=updatedBalance;
        return;
    }
    else{
        alert('cashout Failed')
    }
    






    
})
