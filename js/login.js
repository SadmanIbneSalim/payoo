document.getElementById("input-btn")
.addEventListener('click', function(){
    const inputNumber=document.getElementById('input-number');
    const phoneNumber=inputNumber.value;
    const inputPin=document.getElementById('input-pin');
    const pin=inputPin.value;
    
    if(phoneNumber==='01234567890' && pin==='1234'){
        alert('logged in successfully');
        window.location.assign('/home.html')
    }
    else{
        alert('log in failed');
        return;
    }
    

});
