const postListEl = document.querySelector('.post-list')
const id = localStorage.getItem("id") //using ID from local storage

async function onSearchChange(event) {
    const id = event.target.value; //Getting ID
    renderPosts(id)
}

async function renderPosts(id) {
    // Fetching an API dynamically 
    const posts = await fetch(`https://jsonplaceholder.typicode.com/posts?userId=${id}`)
    const postsData = await posts.json();
    postListEl.innerHTML = postsData.map((post) => postHTML(post)).join('')
}

function postHTML(post) {
    return `
    <div class="post">
      <div class="post__title">
        ${post.title}
      </div>
      <p class="post__body">
        ${post.body}
      </p>
    </div>
    `
}

 renderPosts(id) //passing id from localStorage to renderPosts