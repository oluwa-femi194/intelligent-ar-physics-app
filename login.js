function showForm(formName) {
  // Hide all forms
  document.querySelectorAll(".auth-form").forEach(f => f.classList.remove("active"));
  document.querySelectorAll(".auth-tabs button").forEach(b => b.classList.remove("active"));

  // Show selected form
  document.getElementById(`${formName}Form`).classList.add("active");
  document.getElementById(`${formName}Tab`).classList.add("active");
}
