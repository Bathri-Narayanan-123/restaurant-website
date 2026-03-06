/* RESERVATION */

const form = document.getElementById("reserveForm");

if(form){

form.addEventListener("submit", function(e){

e.preventDefault();

const name=document.getElementById("name").value
const date=document.getElementById("date").value
const guests=document.getElementById("guests").value

fetch("http://localhost:5000/reserve",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({name,date,guests})

})

document.getElementById("message").innerHTML =
"✅ Table Reserved Successfully! We look forward to serving you.";

form.reset()

})

}