console.log("JavaScript file is connected!");

let studentName = "Zulfikhar Islami";
let welcomeMessage = "Welcome to Javascript Practice";

console.log(studentName);
console.log(welcomeMessage);

let profileAvatar = document.querySelector("#profileAvatar");
let profileName = document.querySelector("#profileName");
let profileRole = document.querySelector("#profileRole");
let profileDescription = document.querySelector("#profileDescription");
let messageBox = document.querySelector("#messageBox");
let sayHelloButton = document.querySelector("#sayHelloButton");
let updateProfileButton = document.querySelector("#updateProfileButton");
let resetButton = document.querySelector("#resetButton");

console.log(profileAvatar);
console.log(messageBox);
console.log(sayHelloButton);

sayHelloButton.addEventListener("click", function() {
    console.log("Say hello button is clicked!");
    messageBox.textContent = "Hello, Pioneers! Welcome to Javascript practice";
});

updateProfileButton.addEventListener("click", function() {
   profileAvatar.textContent = "FE";
   profileName.textContent = "Hi, I am Zulfikhar Islami a Front End Developer";
   profileRole.textContent = "Learning Javascript interaction";
   profileDescription.textContent = "Now i can update page content without refreshing the page";
   messageBox.textContent = "Profile update succesfully without refreshing the page";
});

resetButton.addEventListener("click", function () {
    profileAvatar.textContent = "JS";
    profileName.textContent = "Hello, Pioneer!";
    profileRole.textContent = "Frontend Developer in Progress";
    profileDescription.textContent = "I am learning how javascript makes web pages interactive";
    messageBox.textContent = "Click a button to start the interaction";
})