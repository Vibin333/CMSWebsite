// ============================================
// MERGED VALIDATION SCRIPT
// ============================================

document.addEventListener("DOMContentLoaded", () => {
  
  // ============================================
  // HARDCODED CREDENTIALS (In-Memory Storage)
  // ============================================
  const users = {
    doctor: { username: "doctor123", password: "Doctor@123" },
    pharmacist: { username: "pharma123", password: "Pharma@123" }
  };

  
  // ============================================
  // LOGIN FORM VALIDATION
  // ============================================
  
  const loginForm = document.getElementById("loginForm");
  
  if (loginForm) {
    const usernameInput = document.getElementById("username");
    const passwordInput = document.getElementById("password");
    const usernameError = document.getElementById("usernameError");
    const passwordError = document.getElementById("passwordError");

    // Regex patterns
    const usernamePattern = /^[a-zA-Z0-9._-]{4,20}$/;
    const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

    // Clear error messages on input
    usernameInput.addEventListener("input", () => {
      usernameError.style.display = "none";
      usernameInput.classList.remove("is-invalid");
    });

    passwordInput.addEventListener("input", () => {
      passwordError.style.display = "none";
      passwordInput.classList.remove("is-invalid");
    });

    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const username = usernameInput.value.trim();
      const password = passwordInput.value.trim();

      let isValid = true;

      // Clear previous errors
      usernameError.style.display = "none";
      passwordError.style.display = "none";
      usernameInput.classList.remove("is-invalid");
      passwordInput.classList.remove("is-invalid");

      // Validate username format
      if (!usernamePattern.test(username)) {
        isValid = false;
        usernameError.textContent = "⚠ Username must be 4-20 characters (letters, numbers, . _ -)";
        usernameError.style.display = "block";
        usernameInput.classList.add("is-invalid");
      }

      // Validate password format
      if (!passwordPattern.test(password)) {
        isValid = false;
        passwordError.textContent = "⚠ Password must be 8+ chars with uppercase, lowercase, number, and special character";
        passwordError.style.display = "block";
        passwordInput.classList.add("is-invalid");
      }

      if (isValid) {
        // Check credentials against hardcoded users
        if (username === users.doctor.username && password === users.doctor.password) {
          // Redirect to doctor dashboard
          window.location.href = "./main.html";
        } else if (username === users.pharmacist.username && password === users.pharmacist.password) {
          // Redirect to pharmacist dashboard
          window.location.href = "./dashboard.html";
        } else {
          // Invalid credentials
          passwordError.textContent = "⚠ Invalid username or password";
          passwordError.style.display = "block";
          passwordInput.classList.add("is-invalid");
          usernameInput.classList.add("is-invalid");
        }
      }
    });
  }

  
  // ============================================
  // ADD MEDICINE FORM VALIDATION
  // ============================================
  
  const medicineForm = document.getElementById("medicineForm");
  
  if (medicineForm) {
    const nameRegex = /^[A-Za-z\s]+$/;

    medicineForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const medicineName = document.getElementById("medicineName").value.trim();
      const brand = document.getElementById("brand").value.trim();
      const price = parseFloat(document.getElementById("price").value);
      const quantity = parseInt(document.getElementById("quantity").value);
      const expiry = document.getElementById("expiry").value;
      const category = document.getElementById("category").value;
      const description = document.getElementById("description").value.trim();

      // Medicine Name
      if (!nameRegex.test(medicineName) || medicineName.length < 4) {
        return Swal.fire("Invalid Input", "Medicine name must contain only letters/spaces and be at least 4 characters long.", "error");
      }

      // Brand
      if (!nameRegex.test(brand) || brand.length < 4) {
        return Swal.fire("Invalid Input", "Brand must contain only letters/spaces and be at least 4 characters long.", "error");
      }

      // Price
      if (isNaN(price) || price <= 0) {
        return Swal.fire("Invalid Input", "Price must be a number greater than 0.", "error");
      }

      // Quantity
      if (isNaN(quantity) || quantity < 1) {
        return Swal.fire("Invalid Input", "Quantity must be at least 1.", "error");
      }

      // Expiry
      const today = new Date().toISOString().split("T")[0];
      if (!expiry || expiry <= today) {
        return Swal.fire("Invalid Input", "Expiry date must be a future date.", "error");
      }

      // Category
      if (category === "Select Category") {
        return Swal.fire("Invalid Input", "Please select a valid category.", "error");
      }

      // Description
      if (description.length > 0 && description.length < 10) {
        return Swal.fire("Invalid Input", "Description must be at least 10 characters if provided.", "error");
      }

      // ✅ Success
      Swal.fire({
        icon: "success",
        title: "Medicine Added",
        text: "The medicine has been successfully added!",
        confirmButtonColor: "#003366",
        timer: 2000,
        showConfirmButton: false,
        backdrop: true
      });

      medicineForm.reset();
    });
  }

  
  // ============================================
  // EDIT MEDICINE (VIEW MEDICINES PAGE)
  // ============================================
  
  const nameRegex = /^[A-Za-z\s]+$/;

  window.editMedicine = function (index) {
    const med = medicines[index];
    
    Swal.fire({
      title: 'Edit Medicine',
      html: `
        <input id="swal-name" class="swal2-input" placeholder="Medicine Name" value="${med[0]}">
        <input id="swal-brand" class="swal2-input" placeholder="Brand" value="${med[1]}">
        <input id="swal-price" type="number" class="swal2-input" placeholder="Price" value="${med[2]}">
        <input id="swal-qty" type="number" class="swal2-input" placeholder="Quantity" value="${med[3]}">
        <input id="swal-expiry" type="date" class="swal2-input" value="${med[4]}">
        <input id="swal-category" class="swal2-input" placeholder="Category" value="${med[5]}">
        <textarea id="swal-desc" class="swal2-textarea" placeholder="Description">${med[6]}</textarea>
      `,
      focusConfirm: false,
      showCancelButton: true,
      confirmButtonText: 'Submit',
      confirmButtonColor: '#28a745',
      preConfirm: () => {
        const name = document.getElementById('swal-name').value.trim();
        const brand = document.getElementById('swal-brand').value.trim();
        const price = document.getElementById('swal-price').value.trim();
        const qty = document.getElementById('swal-qty').value.trim();
        const expiry = document.getElementById('swal-expiry').value.trim();
        const category = document.getElementById('swal-category').value.trim();
        const desc = document.getElementById('swal-desc').value.trim();

        // Validations
        if (!nameRegex.test(name) || name.length < 4) {
          Swal.showValidationMessage("Medicine name must be at least 4 characters and contain only letters/spaces.");
          return false;
        }

        if (!nameRegex.test(brand) || brand.length < 4) {
          Swal.showValidationMessage("Brand must be at least 4 characters and contain only letters/spaces.");
          return false;
        }

        if (desc.length < 4) {
          Swal.showValidationMessage("Description must be at least 4 characters.");
          return false;
        }

        // Return updated values
        return { name, brand, price, qty, expiry, category, desc };
      }
    }).then((result) => {
      if (result.isConfirmed) {
        const updated = result.value;
        // Update your table or array
        med[0] = updated.name;
        med[1] = updated.brand;
        med[2] = updated.price;
        med[3] = updated.qty;
        med[4] = updated.expiry;
        med[5] = updated.category;
        med[6] = updated.desc;

        // Update table row visually
        const row = document.querySelectorAll('#medicineTableBody tr')[index];
        row.children[1].textContent = updated.name;
        row.children[2].textContent = updated.brand;
        row.children[3].textContent = updated.price;
        row.children[4].textContent = updated.qty;
        row.children[5].textContent = updated.expiry;
        row.children[6].textContent = updated.category;
        row.children[7].textContent = updated.desc;

        Swal.fire({
          title: 'Medicine Updated!',
          icon: 'success',
          timer: 2000,
          showConfirmButton: false
        });
      }
    });
  };
});