$(function () {
    let newPostNumber = 1;

    function createPost(title, body, featured) {
        const $post = $("<article>", { class: featured ? "post featured" : "post" });
        $post.append($("<h2>", { class: "post-title", text: title }));
        $post.append($("<p>", { text: body }));
        $post.append($("<button>", { class: "tag-before", type: "button", text: "Add tag before title" }), " ");
        $post.append($("<button>", { class: "tag-after", type: "button", text: "Add tag after title" }));
        return $post;
    }

    $("#add-post").on("click", function () {
        const number = newPostNumber++;
        $("#post-list").append(createPost(`New draft ${number}`, "A new post added to the end of the list.", false));
    });

    $("#prepend-post").on("click", function () {
        $("#post-list").prepend(createPost("Featured: Editor's choice", "A featured story pinned to the top of the list.", true));
    });

    $("#remove-last").on("click", function () {
        $("#post-list .post").last().remove();
    });

    // Delegation keeps tag controls working on posts added after page load.
    $("#post-list").on("click", ".tag-before, .tag-after", function () {
        const tagText = $("#tag-input").val().trim();
        if (!tagText) return;
        const $tag = $("<span>", { class: "tag", text: tagText });
        const $title = $(this).closest(".post").find(".post-title");
        if ($(this).hasClass("tag-before")) {
            $title.before($tag);
        } else {
            $title.after($tag);
        }
    });

    $("#highlight-keyword").on("click", function () {
        const keyword = $("#keyword-input").val().trim().toLocaleLowerCase();
        $("#post-list .post").each(function () {
            const matches = keyword && $(this).text().toLocaleLowerCase().includes(keyword);
            $(this).css("background-color", matches ? "#fff0a8" : "");
        });
    });
});
