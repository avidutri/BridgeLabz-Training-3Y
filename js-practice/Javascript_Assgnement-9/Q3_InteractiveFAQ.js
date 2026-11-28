$(function () {
    // The adjacent answer panel opens and closes with its own question.
    $(".question").on("click", function () {
        $(this).next(".answer").stop(true, true).slideToggle(180);
    });

    $(".question")
        .on("mouseenter", function () {
            $(this).css("color", "#a34d1c");
        })
        .on("mouseleave", function () {
            $(this).css("color", "");
        })
        .on("dblclick", function () {
            $(".answer").stop(true, true).slideUp(180);
        });

    // Focus and blur feedback is scoped to the question that owns the answer input.
    $(".answer input")
        .on("focus", function () {
            $(this).closest(".faq-item").find(".question").css("background-color", "#e7f2eb");
        })
        .on("blur", function () {
            $(this).closest(".faq-item").find(".question").css("background-color", "");
        });
});
