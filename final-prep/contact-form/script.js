const publicKey = "2Lgf6KiOVyqpNlkd5";
const serviceID = "service_c804uxe";
const templateID = "template_7qj0azg";

const name = document.getElementById("user_name");
const email = document.getElementById("user_email");
const message = document.getElementById("message");
const submit = document.getElementById("submit-btn");
emailjs.init(publicKey);

function sendEmail() {
    if(email.value == "" || name.value == "" || message.value == "")
    {
        alert ("please fill in all the fields!");
        return;
    } 
    submit.innerText = "just a moment...";
    const inputs = {
        to_name: "Mr. Florsheim",
        from_name: name.value,
        email: email.value,
        message: message.value
    };
    emailjs.send(serviceID, templateID, inputs)
    .then(() => { // what you want the computer to say when you successfully send a message
        submit.innerText = "success!";
        email.value = "";
        name.value = "";
        message.value = "";
    })
    .catch((error) => { //if not sent successfully
        console.log(error);
        submit.innerText = "something went wrong";

    });
}






