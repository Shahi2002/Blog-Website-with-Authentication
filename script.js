// ===============================
// BLOG WEBSITE - SCRIPT.JS (PART 1)
// ===============================

// ---------- Elements ----------

const titleInput = document.getElementById("title");
const authorInput = document.getElementById("author");
const categoryInput = document.getElementById("category");
const contentInput = document.getElementById("content");

const saveBtn = document.getElementById("saveBtn");

const blogContainer = document.getElementById("blogContainer");

const themeBtn = document.getElementById("themeBtn");

let editIndex = -1;

// ===============================
// LOCAL STORAGE
// ===============================

let blogs = JSON.parse(localStorage.getItem("blogs")) || [];

// ===============================
// SAVE BLOG
// ===============================

saveBtn.addEventListener("click", saveBlog);

function saveBlog() {

    const title = titleInput.value.trim();
    const author = authorInput.value.trim();
    const category = categoryInput.value;
    const content = contentInput.value.trim();

    if (
        title === "" ||
        author === "" ||
        category === "" ||
        content === ""
    ) {
        alert("Please fill in all fields.");
        return;
    }

    const blog = {

        title,

        author,

        category,

        content,

        date: new Date().toLocaleDateString(),

        likes: 0

    };

    if (editIndex === -1) {

        blogs.unshift(blog);

    } else {

        blog.likes = blogs[editIndex].likes;

        blogs[editIndex] = blog;

        editIndex = -1;

        saveBtn.textContent = "Publish Blog";
    }

    localStorage.setItem("blogs", JSON.stringify(blogs));

    clearForm();

    displayBlogs();
}

// ===============================
// DISPLAY BLOGS
// ===============================

function displayBlogs() {

    blogContainer.innerHTML = "";

    if (blogs.length === 0) {

        blogContainer.innerHTML = `
            <div class="empty-message">
                No blog posts yet.
            </div>
        `;

        return;
    }

    blogs.forEach((blog, index) => {

        const card = document.createElement("div");

        card.className = "blog-card";

        card.innerHTML = `

            <img
            class="blog-image"
            src="https://picsum.photos/600/400?random=${index + 1}"
            alt="Blog Image">

            <div class="blog-content">

                <span class="blog-category">
                    ${blog.category}
                </span>

                <h3 class="blog-title">
                    ${blog.title}
                </h3>

                <p class="blog-author">
                    <strong>Author:</strong>
                    ${blog.author}
                </p>

                <p class="blog-date">
                    ${blog.date}
                </p>

                <p class="blog-text">
                    ${blog.content}
                </p>

                <div class="blog-actions">

                    <button
                        class="like-btn"
                        onclick="likeBlog(${index})">

                        ❤️ ${blog.likes}

                    </button>

                    <button
                        class="edit-btn"
                        onclick="editBlog(${index})">

                        Edit

                    </button>

                    <button
                        class="delete-btn"
                        onclick="deleteBlog(${index})">

                        Delete

                    </button>

                </div>

            </div>

        `;

        blogContainer.appendChild(card);

    });

}

// ===============================
// DELETE BLOG
// ===============================

function deleteBlog(index) {

    const answer = confirm(
        "Delete this blog?"
    );

    if (!answer) return;

    blogs.splice(index, 1);

    localStorage.setItem(
        "blogs",
        JSON.stringify(blogs)
    );

    displayBlogs();

}

// ===============================
// CLEAR FORM
// ===============================

function clearForm() {

    titleInput.value = "";

    authorInput.value = "";

    categoryInput.value = "";

    contentInput.value = "";

}

// ===============================
// DARK MODE
// ===============================

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {

        themeBtn.innerHTML =
            '<i class="fa-solid fa-sun"></i>';

    } else {

        themeBtn.innerHTML =
            '<i class="fa-solid fa-moon"></i>';

    }

});

// ===============================
// LOAD BLOGS
// ===============================

displayBlogs();