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
      <div class="thumbnailCard">
        <img src="${item.image}" alt="${item.title}" loading="lazy">
        <h3>${item.title}</h3>
        <div class="cardDetails">
          <h4 class="views" >Views: ${item.views}</h4>
          <h4 class="ctr">CTR: ${item.ctr}%</h4>
        </div>
      </div>
    `;
  });

  // 3. Inject all generated cards into the page at once
  gallery.innerHTML = cardsHTML;
}

gallery.addEventListener("wheel", (event) => {
  event.preventDefault();
  gallery.scrollLeft += event.deltaY;
})

// Run it when the page loads
loadProjects();