$(function () {
    const $offers = $(".offer");
    let currentIndex = 0;

    $(".hide-offer").on("click", function () {
        $(this).closest(".offer").stop(true, true).hide();
    });
    $("#hide-banners").on("click", function () {
        $offers.stop(true, true).hide();
    });
    $("#show-banners").on("click", function () {
        $offers.stop(true, true).show();
    });
    $("#slide-up").on("click", function () {
        $offers.stop(true, true).slideUp(250);
    });
    $("#slide-down").on("click", function () {
        $offers.stop(true, true).slideDown(250);
    });
    $("#fade-out").on("click", function () {
        $offers.stop(true, true).fadeOut(250);
    });
    $("#fade-in").on("click", function () {
        $offers.stop(true, true).fadeIn(250);
    });

    // Show one offer at a time and wrap around after the last banner.
    $offers.hide().eq(0).show();
    window.setInterval(function () {
        $offers.eq(currentIndex).stop(true, true).fadeOut(350, function () {
            currentIndex = (currentIndex + 1) % $offers.length;
            $offers.eq(currentIndex).stop(true, true).fadeIn(350);
        });
    }, 5000);
});
