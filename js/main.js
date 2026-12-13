// 1. Grab the empty container from index.html
const gallery = document.getElementById("thumbnails");

// 2. Fetch the JSON file and render it
async function loadProjects() {
  // Equivalent to your DB query
  const response = await fetch("data/projects.json");
  
  // Equivalent to ORM mapping rows into a List<Project>
  const projects = await response.json();

  // Equivalent to looping in JSP and filling placeholders
  let cardsHTML = "";

  projects.forEach((item) => {
    cardsHTML += `
      <div class="card">
        <img src="${item.image}" alt="${item.title}" loading="lazy">
        <span class="tag">${item.category}</span>
        <h3>${item.title}</h3>
        <p>${item.description}</p>
      </div>
    `;
  });

  // 3. Inject all generated cards into the page at once
  gallery.innerHTML = cardsHTML;
}

// Run it when the page loads
loadProjects();