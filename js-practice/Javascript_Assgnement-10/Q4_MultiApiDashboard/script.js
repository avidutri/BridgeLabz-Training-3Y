(() => {
    const apiBase = "http://localhost:3004";
    const endpoints = ["users", "orders", "products"];

    function getRecords(endpoint) {
        return fetch(`${apiBase}/${endpoint}`).then(response => {
            if (!response.ok) throw new Error(`${endpoint} request failed with ${response.status}`);
            return response.json();
        });
    }

    // Promise.all starts the three endpoint requests together and updates totals when all succeed.
    Promise.all(endpoints.map(getRecords))
        .then(([users, orders, products]) => {
            document.querySelector("#user-count").textContent = users.length;
            document.querySelector("#order-count").textContent = orders.length;
            document.querySelector("#product-count").textContent = products.length;
            document.querySelector("#dashboard-metrics").hidden = false;
        })
        .catch(() => {
            document.querySelector("#dashboard-warning").hidden = false;
            document.querySelector("#dashboard-metrics").hidden = false;
            ["#user-count", "#order-count", "#product-count"].forEach(selector => {
                document.querySelector(selector).textContent = "Unavailable";
            });
        })
        .finally(() => {
            document.querySelector("#dashboard-skeletons").hidden = true;
        });
})();
