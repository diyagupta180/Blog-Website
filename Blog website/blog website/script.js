let blogs = JSON.parse(localStorage.getItem("blogs")) || [
  {
    title: "Learn HTML",
    content: "HTML is the backbone of web development...",
    category: "tech",
    image: "https://picsum.photos/400/200?1"
  },
  {
    title: "Life Lessons",
    content: "Consistency is the key to success...",
    category: "life",
    image: "https://picsum.photos/400/200?2"
  }
];

function saveBlogs() {
  localStorage.setItem("blogs", JSON.stringify(blogs));
}

// Show blogs (homepage)
function displayBlogs(filter = "all") {
  const container = document.getElementById("blogContainer");
  if (!container) return;

  container.innerHTML = "";

  blogs
    .filter(b => filter === "all" || b.category === filter)
    .forEach((blog, index) => {
      const div = document.createElement("div");
      div.classList.add("card");

      div.innerHTML = `
        <img src="${blog.image}">
        <div class="card-content">
          <h3>${blog.title}</h3>
          <p>${blog.content.substring(0, 60)}...</p>
          <button onclick="readMore(${index})">Read More</button>
        </div>
      `;

      container.appendChild(div);
    });
}

// Open article page
function readMore(index) {
  localStorage.setItem("selectedBlog", JSON.stringify(blogs[index]));
  window.location.href = "article.html";
}

// Filter
const filter = document.getElementById("categoryFilter");
if (filter) {
  filter.addEventListener("change", function () {
    displayBlogs(this.value);
  });
}

// Admin panel
const form = document.getElementById("blogForm");

if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const blog = {
      title: document.getElementById("title").value,
      content: document.getElementById("content").value,
      category: document.getElementById("category").value,
      image: document.getElementById("image").value
    };

    blogs.push(blog);
    saveBlogs();
    alert("Blog added!");
    form.reset();
    displayAdminBlogs();
  });
}

// Show blogs in admin
function displayAdminBlogs() {
  const container = document.getElementById("adminBlogs");
  if (!container) return;

  container.innerHTML = "";

  blogs.forEach((blog, index) => {
    const div = document.createElement("div");
    div.classList.add("card");

    div.innerHTML = `
      <img src="${blog.image}">
      <div class="card-content">
        <h3>${blog.title}</h3>
        <button onclick="deleteBlog(${index})">Delete</button>
      </div>
    `;

    container.appendChild(div);
  });
}

function deleteBlog(index) {
  blogs.splice(index, 1);
  saveBlogs();
  displayAdminBlogs();
}

// Init
displayBlogs();
displayAdminBlogs();