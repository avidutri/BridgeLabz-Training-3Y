$(function () {
    const apiUrl = "http://localhost:3001/products";
    let activeRequest = null;
    let latestSearch = 0;

    function renderProducts(products) {
        const $results = $("#product-results").empty();
        $("#no-products").prop("hidden", products.length !== 0);

        products.forEach(product => {
            const $card = $("<article>", { class: "record-card" });
            $card.append($("<img>", { src: product.image, alt: product.name, loading: "lazy" }));
            $card.append($("<h3>", { text: product.name }));
            $card.append($("<p>", { text: `$${Number(product.price).toFixed(2)}` }));
            $results.append($card);
        });
    }

    function searchProducts(query) {
        const searchId = ++latestSearch;
        if (activeRequest) activeRequest.abort();

        $("#search-error").prop("hidden", true).empty();
        $("#search-loading").prop("hidden", false);
        activeRequest = $.ajax({
            url: apiUrl,
            method: "GET",
            data: { q: query },
            dataType: "json"
        })
            .done(products => {
                if (searchId === latestSearch) renderProducts(products);
            })
            .fail((xhr, status) => {
                if (status !== "abort" && searchId === latestSearch) {
                    $("#product-results").empty();
                    $("#no-products").prop("hidden", true);
                    $("#search-error").text("Could not load products. Make sure the Q1 JSON Server is running.").prop("hidden", false);
                }
            })
            .always(() => {
                if (searchId === latestSearch) $("#search-loading").prop("hidden", true);
            });
    }

    // Send the search term as the JSON Server q query parameter on every input change.
    $("#product-search").on("input", function () {
        searchProducts($(this).val().trim());
    });

    searchProducts("");
});
