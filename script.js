
    const form = document.getElementById("contactForm");
    const formError = document.getElementById("formError");

    form.addEventListener("submit", function(e) {
      e.preventDefault();
      let name = document.getElementById("name").value.trim();
      let email = document.getElementById("email").value.trim();

      if (name === "" || email === "") {
        formError.textContent = "⚠ Please fill all required fields.";
        return;
      }
      if (!/\S+@\S+\.\S+/.test(email)) {
        formError.textContent = "⚠ Please enter a valid email.";
        return;
      }
      formError.textContent = "";
      alert(" Form submitted successfully!");
      form.reset();
    });
    function addTask() {
      const taskInput = document.getElementById("todoInput");
      const taskValue = taskInput.value.trim();
      if (taskValue === "") return;
      const li = document.createElement("li");
      li.textContent = taskValue;
      const delBtn = document.createElement("button");
      delBtn.textContent = "X";
      delBtn.onclick = () => li.remove();
      li.appendChild(delBtn);
      document.getElementById("todo-list").appendChild(li);
      taskInput.value = "";
    }
    function addImage() {
      const urlInput = document.getElementById("imgUrl");
      const url = urlInput.value.trim();
      if (url === "") return;
      const img = document.createElement("img");
      img.src = url;
      img.alt = "Gallery Image";
      document.getElementById("galleryContainer").appendChild(img);
      urlInput.value = "";
    }
