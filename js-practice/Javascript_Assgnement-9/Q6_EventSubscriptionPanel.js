$(function () {
    let notificationsEnabled = false;
    const $topics = $("#topic-list");

    function setTopicState($topic, subscribed) {
        $topic.toggleClass("is-subscribed", subscribed);
        $topic.find(".topic-state").text(subscribed ? "Subscribed" : "Not subscribed");
        $topic.find(".topic-toggle").text(subscribed ? "Unsubscribe" : "Subscribe");
    }

    $("#subscribe-all").on("click", function () {
        notificationsEnabled = true;
        $("#subscription-status").text("Notifications are enabled. Choose the topics you want to receive.");
    });

    $("#unsubscribe-all").on("click", function () {
        notificationsEnabled = false;
        $topics.children(".topic").each(function () {
            setTopicState($(this), false);
        });
        $("#subscription-status").text("Notifications are disabled for all topics.");
    });

    // Delegated click handling also covers topic rows added after the page loads.
    $topics.on("click", ".topic-toggle", function () {
        if (!notificationsEnabled) {
            $("#subscription-status").text("Enable notifications before subscribing to a topic.");
            return;
        }
        const $topic = $(this).closest(".topic");
        const subscribed = !$topic.hasClass("is-subscribed");
        setTopicState($topic, subscribed);
        $("#subscription-status").text(
            subscribed ? `Subscribed to ${$topic.children("span").text()}.` : `Unsubscribed from ${$topic.children("span").text()}.`
        );
    });

    // Each remove handler is namespaced so it can be detached before its row is removed.
    function attachRemoveHandler($button) {
        $button.on("click.subscription", function () {
            const $topic = $(this).closest(".topic");
            const topicName = $topic.children("span").text();
            $(this).off("click.subscription");
            $topic.remove();
            $("#subscription-status").text(`Removed the ${topicName} topic.`);
        });
    }
    $(".remove-topic").each(function () {
        attachRemoveHandler($(this));
    });

    $("#topic-form").on("submit", function (event) {
        event.preventDefault();
        const topicName = $("#topic-input").val().trim();
        if (!topicName) return;

        const $topic = $("<li>", { class: "topic" });
        $topic.append($("<span>").text(topicName), " ");
        $topic.append($("<strong>", { class: "topic-state", text: "Not subscribed" }), " ");
        $topic.append($("<button>", { class: "topic-toggle", type: "button", text: "Subscribe" }), " ");
        const $removeButton = $("<button>", { class: "remove-topic", type: "button", text: "Remove" });
        $topic.append($removeButton);
        $topics.append($topic);
        attachRemoveHandler($removeButton);
        $("#topic-input").val("");
        $("#subscription-status").text(`Added the ${topicName} topic.`);
    });
});
