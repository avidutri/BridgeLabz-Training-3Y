// jQuery 2 takes its own copy and releases the global names without disturbing jQuery 3.
const jq2 = window.jQuery.noConflict(true);

jq1(function () {
    const slides = [
        "Slide 1: Welcome to the dashboard",
        "Slide 2: Your weekly activity is ready",
        "Slide 3: Explore new learning resources",
        "Slide 4: Keep your projects moving",
        "Slide 5: Check out community highlights"
    ];
    let slideIndex = 0;

    jq1("#jquery-versions").text(`(jQuery ${jq1.fn.jquery} + jQuery ${jq2.fn.jquery})`);

    // Version 1 rotates the carousel content and marks the selected widget.
    jq1("#next-slide").on("click", function () {
        slideIndex = (slideIndex + 1) % slides.length;
        jq1("#carousel-slide").text(slides[slideIndex]);
    });

    jq1(".widget").on("click", function () {
        jq1(".widget").removeClass("is-active");
        jq1(this).addClass("is-active");
    });
});

jq2(function () {
    // Version 2 controls the notification dialog and adds lightweight hover tooltips.
    jq2("#open-modal").on("click", function () {
        jq2("#notification-modal").prop("hidden", false);
    });
    jq2("#close-modal, #notification-modal").on("click", function (event) {
        if (event.target === this || this.id === "close-modal") {
            jq2("#notification-modal").prop("hidden", true);
        }
    });

    jq2(".widget")
        .on("mouseenter", function () {
            const $tooltip = jq2("<span>", { class: "tooltip", text: jq2(this).attr("title") });
            jq2(this).append($tooltip);
            $tooltip.fadeIn(100);
        })
        .on("mouseleave", function () {
            jq2(this).children(".tooltip").remove();
        });
});
