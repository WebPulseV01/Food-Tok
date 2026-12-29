function likePost(button) {

  let span = button.querySelector("span");

  let count = Number(span.textContent);

  count++;

  span.textContent = count;

}
function addPost() {

  let name = document.getElementById("name").value;

  let image = document.getElementById("image").value;

  let caption = document.getElementById("caption").value;



  let post = document.createElement("div");

  post.className = "post";



  post.innerHTML = `

    <h2>${name}</h2>

    <img src="${image}">

    <p>${caption}</p>

    <p>⭐ 5/5</p>

    <button onclick="likePost(this)">❤️ Like (<span>0</span>)</button>

  `;



  document.getElementById("feed").appendChild(post);

}