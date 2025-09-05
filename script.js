const getElement = (id) => document.getElementById(id);

const categoryContainer = getElement("categoryContainer");
const newsContainer = getElement("newsContainer");

// খবরের মেনু
const loadCategories = () => {
  fetch("https://news-api-fs.vercel.app/api/categories")
    .then((res) => res.json())
    .then((data) => menuBar(data.categories));
  //  .catch((err) => {
  //   console.log(err);
  // });
};
const menuBar = (categories) => {
  categories.forEach((cat) => {
    categoryContainer.innerHTML += `
            <li id="${cat.id}" class="hover:border-b-4 hover:border-red-600 border-red-600 cursor-pointer">${cat.title}</li>
        `;
    // প্রথমে বর্ডার যোগ করা
    document.querySelector("li").classList.add("border-b-4");
  });
};
categoryContainer.addEventListener("click", (e) => {
  console.log(e.target);
  const allLi = document.querySelectorAll("li");
  allLi.forEach((li) => {
    li.classList.remove("border-b-4");
  });

  if (e.target.localName === "li") {
    e.target.classList.add("border-b-4");
  }
  loadData(e.target.id);
});

// খবরের কার্ড
const loadData = (categoryId) => {
  fetch(`https://news-api-fs.vercel.app/api/categories/${categoryId}`)
    .then((res) => res.json())
    .then((data) => showNews(data.articles));
};

const showNews = (allNews) => {
  newsContainer.innerHTML = "";
  allNews.forEach((news) => {
    newsContainer.innerHTML += `<div class="border  border-gray-300 rounded-lg">
            <div>
             <img src="${news.image.srcset[5].url}"/>
            </div>
            <div id="${news.id}" class="p-2">
                <h1 class="font-extrabold">${news.title}</h1>
            <p class="text-sm">${news.time}</p>
                 <button class="btn">Bookmark</button>
                   <button class="btn">View Details</button>
            </div>
        </div>`;
  });
};

loadCategories();
loadData("main");
