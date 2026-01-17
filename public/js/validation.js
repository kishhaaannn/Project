document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("admissionForm");
  const errors = document.querySelectorAll(".error");

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    errors.forEach(err => err.textContent = "");

    const fullName = form.fullName.value.trim();
    const email = form.email.value.trim();
    const course = form.course.value.trim();
    const phone = form.phone.value.trim();

    let isValid = true;

    if (fullName.length < 3) {
      errors[0].textContent = "Name must be at least 3 characters";
      isValid = false;
    }

    if (!/^\S+@\S+\.\S+$/.test(email)) {
      errors[1].textContent = "Enter a valid email address";
      isValid = false;
    }

    if (course === "") {
      errors[2].textContent = "Course is required";
      isValid = false;
    }

    if (!/^[0-9]{10}$/.test(phone)) {
      errors[3].textContent = "Phone number must be 10 digits";
      isValid = false;
    }

    if (!isValid) return;

    console.log({
      fullName,
      email,
      course,
      phone
    });

    alert("Form submitted successfully!");
    form.reset();
  });
});
