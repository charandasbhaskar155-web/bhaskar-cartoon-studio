
document.addEventListener("DOMContentLoaded", () => {

  document.querySelectorAll("[data-page]").forEach(button => {
    button.addEventListener("click", () => {
      BhaskarNavigation.open(button.dataset.page);
    });
  });

  const list = document.getElementById("project-list");
  const projects = BhaskarStorage.getProjects();

  if (projects.length > 0) {
    list.innerHTML = projects.map(project => `
      <div class="page-message">
        <b>${project.name.replace(/[&<>"']/g, "")}</b>
        <p>आपका सेव किया हुआ प्रोजेक्ट</p>
      </div>
    `).join("");
  }

});
