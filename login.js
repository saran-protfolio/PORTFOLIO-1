
  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/11.4.0/firebase-app.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  const firebaseConfig = {
    apiKey: "AIzaSyBi0JT057_Odo6BjFXvnBQvgudx6oyTYYA",
    authDomain: "login-protolio.firebaseapp.com",
    projectId: "login-protolio",
    storageBucket: "login-protolio.firebasestorage.app",
    messagingSenderId: "877484553535",
    appId: "1:877484553535:web:3fc7af5115996d4cb38f8a"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
    

  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;

  const submit = document.getElementById('submit');
  submit.addEventListener("click",function(event) {
    event.preventDefault()
    alert(5)
  })
  