fetch("/students")
  .then(res => res.json())
  .then(data => {
    const table = document.getElementById("studentTable");

    data.forEach(student => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${student.fullName}</td>
        <td>${student.email}</td>
        <td>${student.course}</td>
        <td>${student.phone}</td>
      `;
      table.appendChild(row);
    });
  });
