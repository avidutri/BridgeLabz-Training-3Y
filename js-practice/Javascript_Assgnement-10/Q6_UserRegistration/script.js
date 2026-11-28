(() => {
    const apiUrl = "http://localhost:3006/users";
    const form = document.querySelector("#registration-form");
    const message = document.querySelector("#registration-message");
    const submitButton = document.querySelector("#register-button");

    form.addEventListener("submit", async event => {
        event.preventDefault();
        const name = document.querySelector("#name").value.trim();
        const email = document.querySelector("#email").value.trim().toLowerCase();
        if (!name || !email) {
            message.textContent = "Enter your name and a valid email address.";
            message.classList.add("error");
            return;
        }

        submitButton.disabled = true;
        message.classList.remove("error");
        message.textContent = "Checking email...";

        try {
            const response = await axios.get(apiUrl, { params: { email } });
            if (response.data.length > 0) {
                message.textContent = "Email already registered.";
                message.classList.add("error");
                return;
            }

            const createdUser = await axios.post(apiUrl, { name, email });
            message.textContent = `Registration successful for ${createdUser.data.name}.`;
            form.reset();
        } catch (error) {
            message.textContent = "Could not complete registration. Make sure the Q6 JSON Server is running.";
            message.classList.add("error");
        } finally {
            submitButton.disabled = false;
        }
    });
})();
