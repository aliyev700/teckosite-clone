// document.addEventListener("DOMContentLoaded", async () => {
//   const container = document.getElementById("products-grid");

//   function getImageUrl(img) {
//     if (!img?.data) return "https://via.placeholder.com/243x232";
//     const attr = img.data.attributes;
//     if (!attr) return "https://via.placeholder.com/243x232";
//     return attr.formats?.medium?.url
//       ? "http://localhost:1337" + attr.formats.medium.url
//       : attr.url
//       ? "http://localhost:1337" + attr.url
//       : "https://via.placeholder.com/243x232";
//   }

//   try {
//     const res = await fetch("http://localhost:1337/api/products?populate=*");
//     const { data } = await res.json();

//     if (!data || data.length === 0) {
//       container.innerHTML = "<p class='text-white'>Нет товаров для отображения</p>";
//       return;
//     }

//     container.innerHTML = data
//       .map(item => {
//         const p = item || {};
//         const title = p.title || "Без названия";
//         const price = p.price ?? 0;
//         const oldprice = p.oldprice ?? 0;

//         const img1 = getImageUrl(p.image);
//         const img2 = getImageUrl(p.hoverimage);

//         return `
// <div class="product">
//   <div class="w-[243px] h-[232px] rounded-lg relative overflow-hidden group">
//     <img src="${img1}" class="w-full h-full object-cover transition-opacity duration-300" alt="${title}" />
//     <img src="${img2}" class="w-full h-full object-cover absolute top-0 left-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" alt="${title}" />
//   </div>

//   <h1 class="text-white mt-2">${title}</h1>

//   <div class="price flex gap-2">
//     ${oldprice > price ? `<p class="line-through text-gray-500 font-sans">$${oldprice}</p>` : ""}
//     <p class="text-[#ff0000] font-sans">$${price}</p>
//   </div>

//   <div class="border border-white hover:bg-blue-700 ml-[208px] relative top-[-40px] w-8 h-8 bg-black text-white rounded-full text-center p-1 text-[14px]">
//     <i class="ri-shopping-cart-line"></i>
//   </div>
// </div>`;
//       })
//       .join("");

//   } catch (err) {
//     console.error("Ошибка загрузки товаров:", err);
//     container.innerHTML = "<p class='text-red-500'>Не удалось загрузить товары. Проверьте Strapi API и CORS.</p>";
//   }
// });







function getImageUrl(img) {
  if (!img?.data?.attributes) return "https://via.placeholder.com/243x232";
  const attr = img.data.attributes;
  // Берём medium, если есть, иначе обычный url
  return attr.formats?.medium?.url
    ? `http://localhost:1337${attr.formats.medium.url}`
    : attr.url
    ? `http://localhost:1337${attr.url}`
    : "https://via.placeholder.com/243x232";
}

document.addEventListener("DOMContentLoaded", async () => {
  const container = document.getElementById("products-grid");

  try {
    const res = await fetch("http://localhost:1337/api/products?populate=*");
    const { data } = await res.json();

    container.innerHTML = data.map(item => { 
        const title = item.title || "Без названия";
        const price = item.price ?? 0;
        const oldprice = item.oldprice ?? 0;

        const img1 = getImageUrl(item.image);
        const img2 = getImageUrl(item.hoverimage);

        return `
<div class="product">
  <div class="w-[243px] h-[232px] rounded-lg relative overflow-hidden group">
    <img src="${img1}" class="w-full h-full object-cover transition-opacity duration-300" alt="${title}" />
    <img src="${img2}" class="w-full h-full object-cover absolute top-0 left-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" alt="${title}" />
  </div>

  <h1 class="text-white mt-2">${title}</h1>

  <div class="price flex gap-2">
    ${oldprice > price ? `<p class="line-through text-gray-500 font-sans">$${oldprice}</p>` : ""}
    <p class="text-[#ff0000] font-sans">$${price}</p>
  </div>

  <div class="border border-white hover:bg-blue-700 ml-[208px] relative top-[-40px] w-8 h-8 bg-black text-white rounded-full text-center p-1 text-[14px]">
    <i class="ri-shopping-cart-line"></i>
  </div>
</div>`;
      })
      .join("");
  } catch (err) {
    console.error("Ошибка загрузки товаров:", err);
    container.innerHTML = "<p class='text-red-500'>Не удалось загрузить товары. Проверьте Strapi API и CORS.</p>";
  }
});
