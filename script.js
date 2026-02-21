const APIkey = "7bbc0f64fc554030b3d68e6d47c46354";
const blogContainer = document.getElementById("container");
const serachFiled = document.getElementById("search");
const searchBtn= document.getElementById("searchbtn");

async function fetchRandomNews(){
  try {
    const apiUrl=`https://newsapi.org/v2/top-headlines?country=us&pageSize=15&apiKey=${APIkey}`;
    const response = await fetch(apiUrl);
    const data = await response.json();

    return data.articles;   // ✅ FIX

  } catch (error) {
     console.error("error fetching random news");
     return [];
  }
}

searchBtn.addEventListener('click',async()=>{
  const query = serachFiled.value.trim();
  if(query!==""){
    try {
    //       const apiUrl=`https://newsapi.org/v2/top-headlines?country=us&pageSize=15&apiKey=${APIkey}`;
    // const response = await fetch(apiUrl);
    // const data = await response.json();
    // console.log(data.articles)
    const articles=await fetechNewsQuery(query);
    displayBlogs(articles)
    } catch (error) {
      console.log("errror")
    }
  }
})

async function fetechNewsQuery(query){
  try {
    const apiUrl=`https://newsapi.org/v2/everything?q=${query}&pageSize=15&apiKey=${APIkey}`;
    const response = await fetch(apiUrl);
    const data = await response.json();

    return data.articles;   // ✅ FIX

  } catch (error) {
     console.error("error fetching news query");
     return [];
  }
}
function displayBlogs(articles){

   blogContainer.innerHTML='';

   articles.forEach((article)=>{

    if(!article.urlToImage || !article.description) return;

    const blogcard = document.createElement("div");
    blogcard.classList.add("card");

    const img= document.createElement("img");
    img.src=article.urlToImage || "fallback.jpg";

    const h3= document.createElement("h3")

    const truncatedTitle=
    article.title
    ? article.title.slice(0,30)+"..."
    : "No title";

    h3.textContent=truncatedTitle;

    const description = document.createElement("p");

    const truncatedDescription =
    article.description
    ? article.description.slice(0,120)+"..."
    : "No description";

    description.textContent= truncatedDescription;

    blogcard.appendChild(img);
    blogcard.appendChild(h3);
    blogcard.appendChild(description);

    blogcard.addEventListener('click',()=>{
      window.open(article.url, "_blank");
    });

    blogContainer.appendChild(blogcard);

   })
}



(async ()=>{
  try{
  const articles=  await fetchRandomNews();
  displayBlogs(articles);
  }catch(error){
  console.error("error in fetching reandom news")
  }
})()