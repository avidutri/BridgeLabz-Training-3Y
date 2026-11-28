(() => {
    const apiUrl = "http://localhost:3002/employees";
    const employeeList = document.querySelector("#employee-list");
    const statusMessage = document.querySelector("#employee-status");
    const employees = new Map();
    const pendingIds = new Set();

    function showMessage(message, isError = false) {
        statusMessage.textContent = message;
        statusMessage.classList.toggle("error", isError);
    }

    function renderEmployees() {
        employeeList.replaceChildren();
        employees.forEach(employee => {
            const item = document.createElement("li");
            item.className = "employee-row";
            item.dataset.id = employee.id;

            const name = document.createElement("strong");
            name.textContent = employee.name;
            const state = document.createElement("span");
            state.className = `status-pill${employee.status === "inactive" ? " inactive" : ""}`;
            state.textContent = employee.status;
            const toggle = document.createElement("button");
            toggle.type = "button";
            toggle.className = "status-toggle";
            toggle.textContent = employee.status === "active" ? "Set inactive" : "Set active";
            toggle.disabled = pendingIds.has(String(employee.id));
            toggle.setAttribute("aria-label", `Change ${employee.name} status`);

            item.append(name, state, toggle);
            employeeList.append(item);
        });
    }

    function loadEmployees() {
        const request = new XMLHttpRequest();
        request.open("GET", apiUrl);
        request.responseType = "json";
        request.onload = () => {
            if (request.status >= 200 && request.status < 300 && Array.isArray(request.response)) {
                request.response.forEach(employee => employees.set(String(employee.id), employee));
                renderEmployees();
                showMessage(`Loaded ${employees.size} employees.`);
            } else {
                showMessage("Could not load employees. Check the Q2 JSON Server.", true);
            }
        };
        request.onerror = () => showMessage("Network error while loading employees.", true);
        request.send();
    }

    employeeList.addEventListener("click", event => {
        const button = event.target.closest(".status-toggle");
        if (!button) return;

        const row = button.closest(".employee-row");
        const employee = employees.get(row.dataset.id);
        const previousStatus = employee.status;
        const nextStatus = previousStatus === "active" ? "inactive" : "active";
        pendingIds.add(String(employee.id));
        employee.status = nextStatus;
        renderEmployees();
        showMessage(`Updating ${employee.name}...`);

        const request = new XMLHttpRequest();
        request.open("PATCH", `${apiUrl}/${encodeURIComponent(employee.id)}`);
        request.setRequestHeader("Content-Type", "application/json");
        request.onload = () => {
            pendingIds.delete(String(employee.id));
            if (request.status >= 200 && request.status < 300) {
                renderEmployees();
                showMessage(`${employee.name} is now ${nextStatus}.`);
                return;
            }
            employee.status = previousStatus;
            renderEmployees();
            showMessage(`Could not update ${employee.name}. The previous status was restored.`, true);
        };
        request.onerror = () => {
            pendingIds.delete(String(employee.id));
            employee.status = previousStatus;
            renderEmployees();
            showMessage(`Network error updating ${employee.name}. The previous status was restored.`, true);
        };
        request.send(JSON.stringify({ status: nextStatus }));
    });

    loadEmployees();
})();
