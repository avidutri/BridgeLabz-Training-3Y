$(function () {
    const $greeting = $("#greeting");
    const $welcomeMessage = $("#welcome-message");
    const quotes = [
        "Small steps every day lead to big changes.",
        "Believe you can, and you are halfway there.",
        "Make today a little better than yesterday."
    ];
    let quoteIndex = 0;
    const hour = new Date().getHours();
    const timeGreeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

    $greeting.text(`${timeGreeting}! Welcome to our website.`);

    // Replace the time-based welcome with a new motivational message on each click.
    $("#change-greeting").on("click", function () {
        $greeting.text(quotes[quoteIndex % quotes.length]);
        quoteIndex++;
    });

    // Clicking the greeting itself demonstrates a simple alert interaction.
    $greeting.on("click", function () {
        alert($(this).text());
    });

    $("#toggle-welcome").on("click", function () {
        $welcomeMessage.toggle();
        const isVisible = $welcomeMessage.is(":visible");
        $(this).text(isVisible ? "Hide Welcome Message" : "Show Welcome Message");
        $(this).attr("aria-expanded", String(isVisible));
    });
});
