$(function () {
    const registeredEmails = [
        "alex@example.com",
        "samira@example.com",
        "jordan@example.com",
        "morgan@example.com",
        "taylor@example.com"
    ];
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const fields = ["name", "email", "password"];

    function setFieldError(fieldName, message) {
        const $field = $(`#${fieldName}`);
        $field.toggleClass("invalid", Boolean(message))
            .css("border-color", message ? "#c62828" : "");
        $(`#${fieldName}-error`).text(message);
    }

    $("#registration-form").on("submit", function (event) {
        event.preventDefault();
        const name = $("#name").val().trim();
        const email = $("#email").val().trim().toLocaleLowerCase();
        const password = $("#password").val();
        const errors = {
            name: name ? "" : "Please enter your name.",
            email: !emailPattern.test(email)
                ? "Enter a valid email address."
                : registeredEmails.includes(email)
                    ? "This email address is already registered."
                    : "",
            password: password.length >= 8 ? "" : "Password must be at least 8 characters."
        };

        fields.forEach(field => setFieldError(field, errors[field]));
        const hasErrors = fields.some(field => errors[field]);
        $("#registration-success").text(
            hasErrors ? "" : `Registration successful. Welcome, ${name}!`
        );
    });

    // Clear stale validation styling as the visitor corrects each field.
    fields.forEach(field => {
        $(`#${field}`).on("input", function () {
            setFieldError(field, "");
            $("#registration-success").empty();
        });
    });
});
