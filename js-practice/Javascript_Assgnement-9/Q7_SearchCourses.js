$(function () {
    const $courses = $("#course-list .course");

    function filterCourses() {
        const query = $("#course-search").val().trim().toLocaleLowerCase();
        let visibleCount = 0;

        $courses.each(function () {
            const $course = $(this);
            const matches = $course.text().toLocaleLowerCase().includes(query);
            $course.toggle(matches);

            // Apply and remove inline CSS on the title to visually emphasize matching results.
            $course.find(".course-title").css({
                backgroundColor: query && matches ? "#fff0a8" : "",
                color: query && matches ? "#493b00" : ""
            });
            if (matches) visibleCount++;
        });

        $("#course-count").text(`${visibleCount} course${visibleCount === 1 ? "" : "s"} found`);
    }

    // keyup makes filtering respond as the visitor types or edits their query.
    $("#course-search").keyup(filterCourses);
    $("#clear-search").on("click", function () {
        $("#course-search").val("");
        filterCourses();
        $("#course-search").trigger("focus");
    });

    filterCourses();
});
