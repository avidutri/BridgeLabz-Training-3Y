(() => {
    const apiUrl = "http://localhost:3005/timetable";
    const weekday = document.querySelector("#weekday");
    const tableBody = document.querySelector("#timetable tbody");
    const statusMessage = document.querySelector("#timetable-status");
    const noClassesMessage = document.querySelector("#no-classes");
    let latestRequest = 0;

    function renderClasses(classes) {
        tableBody.replaceChildren();
        noClassesMessage.hidden = classes.length !== 0;

        classes.forEach(classItem => {
            const row = document.createElement("tr");
            [classItem.subject, classItem.faculty, classItem.time].forEach(value => {
                const cell = document.createElement("td");
                cell.textContent = value;
                row.append(cell);
            });
            tableBody.append(row);
        });
    }

    function loadTimetable() {
        const day = weekday.value;
        const requestId = ++latestRequest;
        statusMessage.textContent = "Loading timetable...";
        statusMessage.classList.remove("error");
        noClassesMessage.hidden = true;
        fetch(`${apiUrl}?day=${encodeURIComponent(day)}`)
            .then(response => {
                if (!response.ok) throw new Error(`Timetable request failed with ${response.status}`);
                return response.json();
            })
            .then(classes => {
                if (requestId !== latestRequest) return;
                renderClasses(classes);
                statusMessage.textContent = `${classes.length} class${classes.length === 1 ? "" : "es"} on ${day}.`;
            })
            .catch(() => {
                if (requestId !== latestRequest) return;
                renderClasses([]);
                statusMessage.textContent = "Could not load the timetable. Check the Q5 JSON Server.";
                statusMessage.classList.add("error");
            });
    }

    weekday.addEventListener("change", loadTimetable);
    loadTimetable();
})();
