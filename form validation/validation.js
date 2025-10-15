document.addEventListener('DOMContentLoaded',()=>{
    const form=document.getElementById('myform');
    const email=document.getElementById('email');
    const password=document.getElementById('password');
    const username=document.getElementById('username');

    const emailFeedback=document.getElementById('emailFeedback');
    const passwordFeedback=document.getElementById('passwordFeedback');
    const usernameFeedback=document.getElementById('usernameFeedback');

    email.addEventListener('input', () => {
        if (email.validity.valid){
            emailFeedback.textContent = 'Valid Email!';
            emailFeedback.className = 'valid';
        }else{
            emailFeedback.textContent = 'Please enter a valid email address.';
            emailFeedback.className = 'error';
        }
    });
    password.addEventListener('input', () => {
        if (password.value.length>=8){
            passwordFeedback.textContent = 'Password is good';
            passwordFeedback.className = 'valid';
        }else{
            passwordFeedback.textContent = 'Please enter 8 characters';
            passwordFeedback.className = 'error';
        }
    });
    username.addEventListener('input', () => {
        if (username.value.length>=3){
            usernameFeedback.textContent = 'username loks good';
            usernameFeedback.className = 'valid';
        }else{
            usernameFeedback.textContent = 'Please enter minimum 3 characters';
            usernameFeedback.className = 'error';
        }
    });
    form.addEventListener('submit', (event) => {
        if (!email.validity.valid || password.value.length < 8 || username.value.length < 3){
            event.preventDefault();
            alert('Please fill out the form correctly before submitting.');
        } 
    })




})