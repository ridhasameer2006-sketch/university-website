const form = document.getElementById("contactForm");

if (form) {

    form.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const subject = document.getElementById("subject").value;
        const message = document.getElementById("message").value;

        const formMessage = document.getElementById("formMessage");

        if (
            name.trim() === "" ||
            email.trim() === "" ||
            subject.trim() === "" ||
            message.trim() === ""
        ) {
            formMessage.textContent = "Please fill in all fields.";
            return;
        }

        formMessage.textContent =
            "Thank you! Your message was checked successfully.";

        form.reset();

    });

}