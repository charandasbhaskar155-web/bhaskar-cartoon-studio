
window.BhaskarStorage = {
  getProjects() {
    try {
      return JSON.parse(
        localStorage.getItem("bhaskar_projects") || "[]"
      );
    } catch {
      return [];
    }
  },

  saveProject(project) {
    const projects = this.getProjects();
    projects.push(project);

    localStorage.setItem(
      "bhaskar_projects",
      JSON.stringify(projects)
    );

    return projects;
  }
};
