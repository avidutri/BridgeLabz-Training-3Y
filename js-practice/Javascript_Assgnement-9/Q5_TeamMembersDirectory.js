$(function () {
    // Clicking a manager affects only their direct-report siblings in the same team list.
    $(".member.manager .member-name").on("click", function () {
        $(this).closest(".member").siblings(".member.report").toggleClass("is-highlighted");
    });

    // The contact paragraph is the employee button's next sibling.
    $(".member-name")
        .on("mouseenter", function () {
            $(this).next(".contact").stop(true, true).slideDown(120);
        })
        .on("mouseleave", function () {
            $(this).next(".contact").stop(true, true).slideUp(120);
        });

    $(".department-title").on("click", function () {
        $(this).parent().parent().children(".team-list").children(".member")
            .css("background-color", "#e8f4ec");
    });

    $("#random-employee").on("click", function () {
        const $members = $(".member");
        const $chosen = $members.eq(Math.floor(Math.random() * $members.length));
        $members.removeClass("is-highlighted");
        $chosen.siblings(".member").addClass("is-highlighted");
        $chosen.addClass("is-highlighted");
    });

    // Use the team's parent section as the scope, then find its list and animate it.
    $(".collapse-team").on("click", function () {
        const $button = $(this);
        const $team = $button.parent().find(".team-list");
        const isExpanded = $button.attr("aria-expanded") === "true";
        $team.stop(true, true).slideToggle(200);
        $button.attr("aria-expanded", String(!isExpanded));
    });
});
