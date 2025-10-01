



function getImageUrl(img) {
  const placeholder = "https://via.placeholder.com/243x232";
  if (!img || !img.url) return placeholder;
  return `http://localhost:1337${img.url}`;
}

document.addEventListener("DOMContentLoaded", async () => {
  const container = document.getElementById("products-grid");

  async function loadProducts(category = "") {
    try {
      let url = "http://localhost:1337/api/products?populate=*";

      console.log("Запрос Strapi:", url);

      const res = await fetch(url);
      const { data } = await res.json();

      console.log("Ответ Strapi:", data); // 👈 посмотри в консоли

      if (!data || data.length === 0) {
        container.innerHTML =
          "<p class='text-white'>Нет товаров для отображения</p>";
        return;
      }

      container.innerHTML = data
        .map((item) => {
          const title = item.title || "Без названия";
          const price = Number(item.price) || 0;
          const oldprice = Number(item.oldprice) || 0;

          // image и hoverimage у тебя — это объект { id, url, ... }
          const img1 = getImageUrl(item.image);
          const img2 = getImageUrl(item.hoverimage);

          return `
<div class="product flex flex-col relative p-3 rounded-lg">
  <a href="product.html?id=${item.id}" class="relative w-[273px] h-[322px] rounded-lg overflow-hidden group block">
    <img src="${img1}" class="w-full h-full object-cover transition-opacity duration-300" alt="${title}" />
    <img src="${img2}" class="w-full h-full object-cover absolute top-0 left-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" alt="${title}" />
  </a>
  <div class="absolute bottom-[24px] right-[15px] w-8 h-8 bg-black text-white rounded-full flex items-center justify-center hover:bg-blue-700 cursor-pointer">
    <i class="ri-shopping-cart-line"></i>
  </div>
  <h1 class="text-white mt-2">${title}</h1>
  <div class="price flex gap-2 mt-1">
    ${
      oldprice
        ? `<p class="line-through text-gray-500 font-sans">$${oldprice}</p>`
        : ""
    }
    <p class="text-[#ff0000] font-sans">$${price}</p>
  </div>
</div>
`;
        })
        .join("");
    } catch (err) {
      console.error("Ошибка загрузки товаров:", err);
      container.innerHTML =
        "<p class='text-red-500'>Не удалось загрузить товары. Проверьте Strapi API и CORS.</p>";
    }
  }

  loadProducts();

  document.getElementById("accessories-btn").addEventListener("click", (e) => {
    e.preventDefault();
    loadProducts("Accessories");
  });
});
