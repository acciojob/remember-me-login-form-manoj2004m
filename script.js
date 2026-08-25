

const form = document.getElementById("loginForm");
const username = document.getElementById("username");
const password = document.getElementById("password");
const checkbox = document.getElementById("checkbox");
const existing = document.getElementById("existing");



if(localStorage.getItem("username") && localStorage.getItem("password")){
existing.classList.remove("hidden");
}

form.addEventListener('submit',(e)=>{



    e.preventDefault()

     alert(`Logged in as ${username.value}`);

   if(checkbox.checked){
     localStorage.setItem("username", username.value);
    localStorage.setItem("password", password.value);

    existing.classList.remove("hidden")
   }else {

      
        localStorage.removeItem("username");
        localStorage.removeItem("password");

       
        existing.classList.add("hidden");
    }

});


existing.addEventListener('click',()=>{

    
     const savedUsername = localStorage.getItem("username");

    alert(`Logged in as ${savedUsername}`);


})