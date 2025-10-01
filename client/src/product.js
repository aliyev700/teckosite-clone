




function getImageUrl(img) {
  if (!img || !img.url) return "https://via.placeholder.com/400";
  return `http://10.0.23.78:1337${img.url}`;
}


async function loadReviews(productId) {
  try {
    const res = await fetch(`http://10.0.23.78:1337/api/reviewks?filters[product][id][$eq]=${productId}`);
    const json = await res.json();

    const reviewsList = document.getElementById("reviews-list");
    if (!reviewsList) return;

    reviewsList.innerHTML = ""; // очищаем перед загрузкой

    json.data.forEach(review => {
      const div = document.createElement("div");
      div.className = "bg-gray-700 p-4 rounded-md";
      div.innerHTML = `
        <p class="font-semibold text-gray-200">${review.attributes.name}</p>
        <p class="text-gray-300">${review.attributes.text}</p>
      `;
      reviewsList.appendChild(div);
    });
  } catch (err) {
    console.error("Ошибка загрузки отзывов:", err);
  }
}

// --- Главная функция загрузки товара ---
async function loadProduct() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  if (!id) {
    document.getElementById("product").innerHTML = "<p>❌ Нет ID товара</p>";
    return;
  }

  try {
    const res = await fetch(`http://10.0.23.78:1337/api/products?populate=*`);
    const json = await res.json();

    if (!json.data || json.data.length === 0) {
      document.getElementById("product").innerHTML = "<p>❌ Товар не найден</p>";
      return;
    }

    const product = json.data.find(item => item.id == id);
    if (!product) {
      document.getElementById("product").innerHTML = "<p>❌ Товар не найден</p>";
      return;
    }

    const title = product.title || "Без названия";
    const price = product.price || 0;
    const oldprice = product.oldprice || null;
    const img1 = getImageUrl(product.image);
    const img2 = getImageUrl(product.hoverimage);

    // --- HTML товара + отзывы ---
    document.getElementById("product").innerHTML = `
      <div class="bg-gray-800 p-6 rounded-lg shadow-lg flex flex-col md:flex-row gap-6">
        <div class="flex flex-col gap-4">
          <img src="${img2}" alt="${title}" class="rounded-lg w-20 h-20 object-cover">
          <img src="${img1}" alt="${title}" class="rounded-lg w-20 h-20 object-cover">
        </div>
        <div class="flex-1 relative w-full md:w-1/2 h-100 rounded-lg">
          <img src="${img1}" alt="${title}" class="rounded-lg w-full h-full object-cover">
          <img src="${img2}" alt="${title}" class="rounded-lg w-full h-full object-cover absolute top-0 left-0 opacity-0 hover:opacity-100">
        </div>
        <div class="flex-1 flex flex-col justify-between">
          <div>
            <h1 class="text-3xl font-bold mb-4 text-white">${title}</h1>
            <div class="flex gap-4 items-center mb-4">
              ${oldprice ? `<p class="line-through text-gray-400 text-lg">$${oldprice}</p>` : ""}
              <p class="text-red-500 text-2xl font-bold">$${price}</p>
            </div>

            <form class="cart mt-4">
              <div class="quantity mb-4">
                <label for="quantity_${id}" class="block mb-1 text-sm font-medium text-gray-200">QTY</label>
                <div class="flex items-center border rounded-md overflow-hidden w-max">
                  <button type="button" class="px-3 py-1 bg-gray-700 text-gray-200 hover:bg-gray-600 quantity-down">-</button>
                  <input type="number" id="quantity_${id}" name="quantity" value="1" min="1" step="1" class="w-16 text-center border-l border-r bg-gray-800 text-white focus:outline-none">
                  <button type="button" class="px-3 py-1 bg-gray-700 text-gray-200 hover:bg-gray-600 quantity-up">+</button>
                </div>
              </div>

              <button type="submit" class="w-full md:w-auto bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-md transition-colors">Add to cart</button>
            </form>
          </div>

          <a href="shop.html" class="inline-block mt-4 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg w-fit">⬅ Назад в магазин</a>
        </div>
      </div>

      <!-- Секция отзывов -->
      <div id="reviews" class="mt-8">
        <h2 class="text-2xl font-bold mb-4 text-white">Отзывы</h2>
        <div id="reviews-list" class="flex flex-col gap-4 mb-6"></div>

        <form id="review-form" class="flex flex-col gap-2">
          <input type="text" id="review-name" placeholder="Ваше имя" class="px-3 py-2 rounded-md border border-gray-600 bg-gray-800 text-white focus:outline-none">
          <textarea id="review-text" placeholder="Ваш отзыв" rows="3" class="px-3 py-2 rounded-md border border-gray-600 bg-gray-800 text-white focus:outline-none"></textarea>
          <button type="submit" class="w-fit bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md mt-2">Оставить отзыв</button>
        </form>
      </div>
    `;

    // --- Кнопки + и - ---
    document.querySelectorAll(".quantity-down").forEach(btn => {
      btn.addEventListener("click", () => {
        const input = btn.nextElementSibling;
        let value = parseInt(input.value) || 1;
        if (value > 1) input.value = value - 1;
      });
    });

    document.querySelectorAll(".quantity-up").forEach(btn => {
      btn.addEventListener("click", () => {
        const input = btn.previousElementSibling;
        let value = parseInt(input.value) || 1;
        input.value = value + 1;
      });
    });

    // --- Загрузка отзывов ---
    loadReviews(Number(id));

    // --- Добавление нового отзыва ---
    const reviewForm = document.getElementById("review-form");
    reviewForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = document.getElementById("review-name").value.trim();
      const text = document.getElementById("review-text").value.trim();
      if (!name || !text) return;

      try {
        const res = await fetch("http://10.0.23.78:1337/api/reviewks", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
         body: JSON.stringify({
  data: {
    name: name,
    text: text,
    product: {
      connect: [Number(id)]
    }
  }
})

        });

        if (!res.ok) throw new Error("Ошибка сервера");

        const json = await res.json();
        if (json.data) {
          const reviewsList = document.getElementById("reviews-list");
          const div = document.createElement("div");
          div.className = "bg-gray-700 p-4 rounded-md";
          div.innerHTML = `
            <p class="font-semibold text-gray-200">${name}</p>
            <p class="text-gray-300">${text}</p>
          `;
          reviewsList.prepend(div);
          reviewForm.reset();
        }
      } catch (err) {
        console.error("Ошибка добавления отзыва:", err);
        alert("Не удалось добавить отзыв. Проверьте консоль и настройки Strapi.");
      }
    });

  } catch (err) {
    console.error("Ошибка загрузки товара:", err);
    document.getElementById("product").innerHTML = "<p>⚠ Ошибка загрузки товара</p>";
  }
}

// --- Запуск после загрузки страницы ---
document.addEventListener("DOMContentLoaded", loadProduct);









