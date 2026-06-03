const signUpForm = document.getElementById("signUpForm");
const usernameInput = document.getElementById("username");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");

const usernameError = document.getElementById("usernameError");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");


signUpForm.addEventListener("submit", (e)=>{
    e.preventDefault();

let isValid = true;

    //  get the values
 const username = usernameInput.value.trim();
 const email = emailInput.value.trim();
 const password = passwordInput.value.trim();



//  validate

// username
if(username === ""){
    usernameError.textContent= "username is required";
    isValid = false;
}

// email
// eamil regex
const emailRegex  = /^[a-z0-9._-]+@[a-z0-9.-]+\.[a-z]{2,3}$/; 
if(email === ""){
    emailError.textContent= "email is required";
    isValid=false;
}else if(!emailRegex.test(email)){
emailError.textContent="Please enter a valid email address";
isValid= false;
}

// password
if(password === ""){
    passwordError.textContent="password is required";
    isValid=false;
}else if(password.length < 8){
 passwordError.textContent= "password must be at least 8 characters long";
 isValid= false;
}

if(isValid){
   
    console.log("All the inputs are valid");
} else {
     const inputBorder= document.querySelectorAll(".form-group input");
     inputBorder.forEach((input) => {
         input.style.border = "1px solid red";
     });
       console.log("Fail to submit, some of the fields are invalid")
}


})

 const resendButton = document.getElementById("resend");
 let countdown = 10;
 let intervalId= null;
 
 function startCountdown() {
   resendButton.disabled = true;
    secondsLeft = 10;
   resendButton.textContent = `Resend Verification (${secondsLeft}s)`;

    if (intervalId) clearInterval(intervalId);

    intervalId = setInterval(function() {
        secondsLeft--;
        if (secondsLeft >= 0) {
           resendButton.textContent = `Resend Verification (${secondsLeft}s)`;
        }

        if (secondsLeft === 0) {
            clearInterval(intervalId);
            intervalId = null;
           resendButton.disabled = false;
           resendButton.textContent = 'Resend Verification (click now)';
        }
    }, 10000);
}


startCountdown();


resendButton.addEventListener('click', function() {
    if (!resendButton.disabled) {
        alert('Verification email resent (simulated).');
    }
});
