document.getElementById('employeeForm').addEventListener('submit', async function (e) {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const phone = document.getElementById('phone').value.trim();

  try {
    const response = await fetch("/api/employee", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, phone })
    });

    const data = await response.json();
    console.log("Saved:", data);
    alert("Employee saved successfully!");

    if (response.ok) {
      document.getElementById("employeeForm").reset();

      const resultDiv = document.getElementById("result");
      resultDiv.innerHTML = `
        <div class="success-message">
          <h2>Employee Registered Successfully ✅</h2>
          <p><strong>ID:</strong> ${data.id}</p>
          <p><strong>Name:</strong> ${data.name}</p>
          <p><strong>Email:</strong> ${data.email}</p>
          <p><strong>Phone:</strong> ${data.phone}</p>
          <p>See full list at <a href="/api/employee" target="_blank">All Employees</a></p>
        </div>
      `;
    } else {
      alert("Error: " + data.error);
    }
  } catch (error) {
    console.error("Error saving employee:", error);
    alert("Something went wrong!");
  }
});
