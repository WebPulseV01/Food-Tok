
function likePost(button) {
  let span = button.querySelector("span");
  let count = Number(span.textContent);

  count++;

  span.textContent = count;
}

function addPost() {
  let name = document.getElementById("name").value.trim();
  let image = document.getElementById("image").value.trim();
  let caption = document.getElementById("caption").value.trim();

  if (!name || !image || !caption) {
    alert("Please fill in all the boxes!");
    return;
  }

  let post = document.createElement("div");
  post.className = "post";

  let heading = document.createElement("h2");
  heading.textContent = "🍴 " + name;

  let photo = document.createElement("img");
  photo.src = image;
  photo.alt = name;

  let description = document.createElement("p");
  description.textContent = caption;

  let rating = document.createElement("p");
  rating.textContent = "⭐ New food discovery!";

  let button = document.createElement("button");
  button.innerHTML = "❤️ Like (<span>0</span>)";

  button.onclick = function() {
    likePost(button);
  };

  post.append(heading, photo, description, rating, button);

  document.getElementById("feed").prepend(post);

  document.getElementById("name").value = "";
  document.getElementById("image").value = "";
  document.getElementById("caption").value = "";
}
