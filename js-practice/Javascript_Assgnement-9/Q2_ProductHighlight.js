$(function () {
    // Keep card selection and favorite selection independent so the inner button won't select its card.
    $(".product-card").on("click", function (event) {
        if ($(event.target).closest(".favorite").length) return;

        const $card = $(this);
        $card.toggleClass("is-highlighted");
        if (Number($card.data("stock")) === 0) {
            alert(`${$card.find("h3").text()} is currently out of stock.`);
        }
    });

    $(".product-card")
        .on("mouseenter", function () {
            $(this).find(".details").stop(true, true).slideDown(150);
        })
        .on("mouseleave", function () {
            $(this).find(".details").stop(true, true).slideUp(150);
        });

    $(".favorite").on("click", function (event) {
        event.stopPropagation();
        const isSelected = $(this).toggleClass("selected").hasClass("selected");
        $(this).attr("aria-pressed", String(isSelected)).text(isSelected ? "♥ Favorited" : "♡ Favorite");
    });
});
