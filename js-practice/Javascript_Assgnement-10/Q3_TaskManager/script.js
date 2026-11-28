$(function () {
    const apiUrl = "http://localhost:3003/tasks";
    let visibleTasks = [];

    function getFilterParams(filter) {
        if (filter === "completed") return { completed: true };
        if (["low", "medium", "high"].includes(filter)) return { priority: filter };
        return {};
    }

    function renderTasks(tasks) {
        visibleTasks = tasks;
        const $list = $("#task-list").empty();
        $("#no-tasks").prop("hidden", tasks.length !== 0);

        tasks.forEach(task => {
            const $row = $("<li>", { class: `task-row${task.completed ? " completed" : ""}` });
            $row.attr("data-id", task.id);
            const $label = $("<label>", { class: "task-label" });
            const $checkbox = $("<input>", { type: "checkbox", class: "task-completed" }).prop("checked", task.completed);
            $label.append($checkbox, $("<span>", { text: task.title }));
            const $priority = $("<span>", { class: `priority ${task.priority}`, text: `${task.priority} priority` });
            $row.append($label, $priority);
            $list.append($row);
        });
    }

    function loadTasks() {
        const filter = $("#task-filter").val();
        $("#task-status").text("Loading tasks...");
        $.ajax({
            url: apiUrl,
            method: "GET",
            data: getFilterParams(filter),
            dataType: "json"
        })
            .done(tasks => {
                renderTasks(tasks);
                $("#task-status").removeClass("error").text(`Loaded ${tasks.length} task${tasks.length === 1 ? "" : "s"}.`);
            })
            .fail(() => $("#task-status").text("Could not load tasks. Check the Q3 JSON Server.").addClass("error"));
    }

    // Reload from JSON Server with a query parameter whenever the selected filter changes.
    $("#task-filter").on("change", loadTasks);

    $("#task-list").on("change", ".task-completed", function () {
        const $checkbox = $(this);
        const taskId = String($checkbox.closest(".task-row").data("id"));
        const task = visibleTasks.find(item => String(item.id) === taskId);
        const previousValue = task.completed;
        const nextValue = $checkbox.prop("checked");
        task.completed = nextValue;
        $checkbox.closest(".task-row").toggleClass("completed", nextValue);
        $("#task-status").removeClass("error").text("Saving task...");

        $.ajax({
            url: `${apiUrl}/${encodeURIComponent(task.id)}`,
            method: "PATCH",
            contentType: "application/json",
            data: JSON.stringify({ completed: nextValue })
        })
            .done(loadTasks)
            .fail(() => {
                task.completed = previousValue;
                $checkbox.prop("checked", previousValue).closest(".task-row").toggleClass("completed", previousValue);
                $("#task-status").text("Could not save the task. The previous value was restored.").addClass("error");
            });
    });

    loadTasks();
});
