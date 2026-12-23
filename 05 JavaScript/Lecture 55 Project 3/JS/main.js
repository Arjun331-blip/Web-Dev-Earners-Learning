let API = "https://dummyjson.com/products?limit=0";
const CATEGORY_API = "https://dummyjson.com/products/categories";
const productContainer = document.querySelector("#products-container");
const categoryFilter = document.querySelector("#category-filters");
const searchInput = document.querySelector("#search-input");
const wishlistCount = document.querySelector("#wishlist-count");
const cartCount = document.querySelector("#cart-count");

let count = 1;
let allProducts = [];
let allCategory = [];
let allWishlist = [];
let allAddToCartProducts = [];

function getItems(key) {
  return JSON.parse(localStorage.getItem(key)) || [];
}

function setItems(key, data) {
  localStorage.setItem(key,JSON.stringify(data))
}

async function fetchProducts(url) {
  try {
    const response = await fetch(url);
    const data = await response.json();
    allProducts = data.products;
    // console.log(data.products)
    renderProducts(data.products);
  } catch (err) {}
}

function renderProducts(products) {
  productContainer.innerHTML = "";
  if (products.length >= 1) {
    products.forEach((p) => {
      let article = document.createElement("article");
      article.className =
        "bg-white border border-slate-200 rounded-lg p-4 flex flex-col justify-between hover:border-slate-300 hover:shadow-sm transition";
      let card = `
            <div
              class="h-48 w-full flex items-center justify-center p-3 mb-4 bg-white"
            >
              <img
                src=${p.thumbnail}
                alt=${p.title}
                class="max-h-full max-w-full object-contain"
                loading="lazy"
              />
            </div>
            <div class="flex-grow flex flex-col">
              <span
                class="text-xs font-semibold text-teal-700 uppercase tracking-wider mb-1"
              >
                ${p.category.replace("-", " ")}
              </span>
              <h2
                class="font-semibold text-slate-900 text-sm mb-2 line-clamp-2"
                title="${p.title}"
              >
                ${p.title}
              </h2>
              <div class="mt-auto pt-2">
                <span class="text-lg font-bold text-slate-900"> ₹${Math.round(p.price * 96.29)} </span>
              </div>
              <a
                href="product-details.html?id=${p.id}"
                class="mt-4 block w-full text-center bg-teal-700 hover:bg-teal-800 text-white text-sm font-medium py-2 px-4 rounded transition"
              >
                View Details
              </a>
            </div>
    `;
      article.innerHTML = card;
      productContainer.append(article);
    });
  } else {
    productContainer.innerHTML = "Product Not Found";
  }
}

async function fetchCategory() {
  try {
    const response = await fetch(CATEGORY_API);
    const data = await response.json();
    allCategory = [{ name: "All", slug: "all", url: API }, ...data];
    renderCategory();
  } catch (err) {}
}

function renderCategory(category = "all") {
  categoryFilter.innerHTML = "";
  allCategory.forEach(({ name, slug, url }) => {
    let button = document.createElement("button");
    if (category === slug) {
      button.className =
        "px-4 py-1.5 rounded-md text-sm font-medium bg-teal-700 text-white transition capitalize";
    } else {
      button.className =
        "px-4 py-1.5 rounded-md text-sm font-medium bg-white text-slate-700 border capitalize border-slate-300 hover:bg-slate-100 transition";
    }
    button.type = "button";
    button.textContent = name;
    button.dataset.category = slug;
    button.dataset.url = url;
    categoryFilter.append(button);
  });
}

if (categoryFilter) {
  categoryFilter.addEventListener("click", (e) => {
    e.stopPropagation();
    const button = e.target;
    if (button.type) {
      button.className = "";
      let text = button.dataset.category;
      let url = button.dataset.url;
      renderCategory(text);
      fetchProducts(url);
    }
  });
}

if (productContainer) {
  productContainer.addEventListener("click", (e) => {
    e.stopPropagation();
  });
  fetchProducts(API);
  fetchCategory();
}

if (searchInput) {
  searchInput.addEventListener("input", (e) => {
    e.stopPropagation();
    let inputValue = searchInput.value;
    fetchProducts(`https://dummyjson.com/products/search?q=${inputValue}`);
  });
}

function convertINR(price) {
  return Math.round(price * 96.29);
}

async function loadProductPage() {
  const productDetailContainer = document.querySelector(
    "#product-detail-container",
  );
  if (!productDetailContainer) {
    return;
  }
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  productDetailContainer.innerHTML = "Loading...";
  const url = `https://dummyjson.com/products/${id}`;
  const response = await fetch(url);
  const singleProduct = await response.json();
  if (singleProduct.message) {
    productDetailContainer.innerHTML = "Failed to load product details";
    return;
  }
  productDetailContainer.innerHTML = `
              <div class="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
          <div
            class="bg-white border border-slate-200 rounded-lg p-8 flex items-center justify-center min-h-[350px] md:min-h-[440px]"
          >
            <img
              src=${singleProduct.thumbnail}
              alt=${singleProduct.title}
              class="max-h-96 max-w-full object-contain"
            />
          </div>

          <div class="flex flex-col">
            <div>
              <span
                class="inline-block text-xs font-semibold text-teal-700 uppercase tracking-wider mb-2"
              >
                ${singleProduct.category}
              </span>
            </div>

            <h1
              class="text-2xl sm:text-3xl font-bold text-slate-900 leading-tight mb-3"
            >
              ${singleProduct.title}
            </h1>

            <div class="flex items-center gap-1 mb-4">
              <div class="flex items-center" aria-label="2.6 out of 5 stars">
                <svg
                  class="w-5 h-5 text-amber-400 fill-current"
                  viewBox="0 0 20 20"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
                  />
                </svg>
                <svg
                  class="w-5 h-5 text-amber-400 fill-current"
                  viewBox="0 0 20 20"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
                  />
                </svg>
                <svg
                  class="w-5 h-5 text-amber-400 fill-current"
                  viewBox="0 0 20 20"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
                  />
                </svg>
                <svg
                  class="w-5 h-5 text-slate-300 fill-current"
                  viewBox="0 0 20 20"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
                  />
                </svg>
                <svg
                  class="w-5 h-5 text-slate-300 fill-current"
                  viewBox="0 0 20 20"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
                  />
                </svg>
              </div>
              <span class="ml-2 text-sm text-slate-500 font-medium">
                ${singleProduct.rating} (${singleProduct.reviews.length} reviews)
              </span>
            </div>

            <div class="mb-6">
              <span class="text-2xl sm:text-3xl font-bold text-slate-900">
                ₹${convertINR(singleProduct.price)}
              </span>
            </div>

            <div class="border-t border-b border-slate-200 py-6 mb-6">
              <p class="text-slate-600 text-base leading-relaxed">
                ${singleProduct.description}
              </p>
            </div>

            <div
              class="flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
            >
              <div
                class="flex items-center border border-slate-300 rounded-md bg-white w-fit"
              >
                <button
                  type="button" 
                  id="qty-minus"
                  class="p-2.5 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-l-md transition"
                  aria-label="Decrease quantity"
                >
                  <svg
                    class="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M20 12H4"
                    ></path>
                  </svg>
                </button>

                <span
                  id="qty-value"
                  class="w-12 text-center text-sm font-semibold text-slate-900 select-none"
                >
                  1
                </span>

                <button
                  type="button" 
                  id="qty-plus"
                  class="p-2.5 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-r-md transition"
                  aria-label="Increase quantity"
                >
                  <svg
                    class="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M12 4v16m8-8H4"
                    ></path>
                  </svg>
                </button>
              </div>

              <button
                type="button"
                id="add-to-cart-btn"
                class="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 bg-teal-700 hover:bg-teal-800 text-white font-medium py-2.5 px-6 rounded-md shadow-sm transition"
              >
                <svg
                  class="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                  ></path>
                </svg>
                <span>Add to Cart</span>
              </button>

              <button
                type="button"
                id="add-to-wishlist-btn"
                class="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 border border-teal-700 text-teal-700 hover:bg-teal-50 font-medium py-2.5 px-6 rounded-md shadow-sm transition"
              >
                <svg
                  id="wishlist-btn-icon"
                  class="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                  ></path>
                </svg>
                <span id="wishlist-btn-text">Add to Wishlist</span>
              </button>
            </div>
          </div>
        </div>
  `;
  const addWishlistBtn = document.querySelector("#add-to-wishlist-btn");
  const addToCartBtn = document.querySelector("#add-to-cart-btn");
  const quantityPlus = document.querySelector("#qty-plus");
  const quantityMinus = document.querySelector("#qty-minus");
  const quantityValue = document.querySelector("#qty-value");
  addWishlistBtn.addEventListener("click", (e) => {
    e.preventDefault();
    let allWishlist = getItems("wishlist");
    if (allWishlist.length) {
      for(let i=0;i<allWishlist.length;i++){
        if(allWishlist[i].id === singleProduct.id)break;
          setItems("wishlist", [singleProduct, ...allWishlist]);
      }
    } else {
      setItems("wishlist", [singleProduct, ...allWishlist]);
    }
    countWishlist();
  });
  addToCartBtn.addEventListener("click", (e) => {
    e.preventDefault();
    let allAddToCartProducts = getItems("cart");
    if (allAddToCartProducts.length) {
      for(let i=0;i<allAddToCartProducts.length;i++){
        if(allAddToCartProducts[i].id === singleProduct.id) break;
          setItems("cart", [singleProduct, ...allAddToCartProducts]);
      }
    } else {
      setItems("cart", [singleProduct, ...allAddToCartProducts]);
    }
    addToCartCount();
  });
  quantityPlus.addEventListener("click", (e) => {
    count = (count >= 1)? count + 1 : 1;
    quantityValue.textContent = count;
  })
  quantityMinus.addEventListener("click", (e) => {
    count = (count > 1)? count - 1 : 1;
    quantityValue.textContent = count;
  })
}

function countWishlist(){
  wishlistCount.textContent = getItems("wishlist").length;
}

function addToCartCount(){
  cartCount.textContent = getItems("cart").length;
}

function loadWishlistPage(){
  const wishlistContainer = document.querySelector("#wishlist-container");
  if(!wishlistContainer) return;
  let outerDiv = document.createElement("div");
  outerDiv.className = "bg-white border border-slate-200 rounded-lg divide-y divide-slate-200 overflow-hidden shadow-sm";

  allWishlist = getItems("wishlist");
  if(allWishlist.length === 0){
    wishlistContainer.innerHTML = "";
    wishlistContainer.innerHTML = `
              <div class="bg-white border border-slate-200 rounded-lg p-12 text-center max-w-md mx-auto my-8">
        <div class="w-16 h-16 mx-auto mb-4 text-slate-300 flex items-center justify-center">
          <svg class="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
          </svg>
        </div>
        <h2 class="text-xl font-semibold text-slate-800 mb-2">Your wishlist is empty</h2>
        <p class="text-slate-500 text-sm mb-6">Looks like you haven't saved any products to your wishlist yet.</p>
        <a href="index.html" class="inline-flex items-center justify-center bg-teal-700 hover:bg-teal-800 text-white font-medium px-6 py-2.5 rounded-md transition text-sm">
          Start Shopping
        </a>
      </div>
    `;
  } else {
    wishlistContainer.innerHTML = "";
  allWishlist.forEach(({thumbnail, title, price, id}) => {
    let innerDiv = document.createElement("div");
    innerDiv.className = "p-4 sm:p-6 flex flex-col sm:flex-row items-center gap-4 sm:gap-6 justify-between";
    innerDiv.innerHTML = `
            <div
              class="flex items-center gap-4 w-full sm:w-auto flex-1 min-w-0"
            >
              <div
                class="w-16 h-16 sm:w-20 sm:h-20 bg-white border border-slate-200 rounded p-1.5 flex items-center justify-center shrink-0"
              >
                <img
                  src=${thumbnail}
                  alt=${title}
                  class="max-h-full max-w-full object-contain"
                />
              </div>
              <div class="min-w-0 flex-1">
                <a
                  href="product-details.html?id=${id}"
                  class="text-sm font-semibold text-slate-900 hover:text-teal-700 line-clamp-2 transition"
                  title=${title}
                >
                  ${title}
                </a>
                <p class="text-sm font-bold text-slate-900 mt-1">₹${convertINR(price)}</p>
              </div>
            </div>
            <div
              class="flex items-center gap-3 w-full sm:w-auto shrink-0 justify-end"
            >
              <button
                type="button" data-id=${id}
                class="wishlist-add-cart-btn inline-flex items-center justify-center gap-1.5 bg-teal-700 hover:bg-teal-800 text-white text-sm font-medium py-2 px-4 rounded transition shadow-sm addToCart"
              >
                <svg
                  class="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                  ></path>
                </svg>
                <span>Add to Cart</span>
              </button>
              <button
                type="button" data-id=${id}
                class="wishlist-remove-btn inline-flex items-center justify-center gap-1.5 text-slate-500 hover:text-red-600 border border-slate-300 hover:border-red-300 text-sm font-medium py-2 px-3 rounded transition removeProductWishlist"
                title="Remove from Wishlist"
              >
                <svg
                  class="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                  ></path>
                </svg>
                <span>Remove from Wishlist</span>
              </button>
            </div>
    `;
      outerDiv.append(innerDiv);
  })
    wishlistContainer.append(outerDiv);
  }

  wishlistContainer.addEventListener("click", (e) => {
    e.stopPropagation();
    let removeProduct = e.target.closest(".removeProductWishlist");
    let addToCart = e.target.closest(".addToCart");
    if(removeProduct){
      const removeProductId = Number(removeProduct.dataset.id);
      let filterProduct = allWishlist.filter(({id}) => id !== removeProductId);
      setItems("wishlist", filterProduct);
      loadWishlistPage();
      countWishlist();
    }
    if(addToCart){
      const addToCartId = Number(addToCart.dataset.id);
      let cartProduct = allWishlist.find(({id}) => Number(id) === addToCartId);
      if (cartProduct) {
    // 2. Existing items get karein
    let currentCart = getItems("cart") || [];
    if (!Array.isArray(currentCart)) currentCart = [];

    // 3. Check karein product pehle se cart mein hai ya nahi
    const existingProduct = currentCart.find(({ id }) => Number(id) === addToCartId);

    if (existingProduct) {
      // Agar pehle se hai toh sirf quantity badhayein (duplication se bachne ke liye)
      existingProduct.quantity = (existingProduct.quantity || 1) + 1;
    } else {
      // Agar naya item hai tabhi push karein
      currentCart.push({ ...cartProduct, quantity: 1 });
    }
      setItems("cart", currentCart);
      loadAddToCart(); 
      addToCartCount();
    }

  }
  })
}

function loadAddToCart(){
  const cartContainer = document.querySelector("#cart-container");
  if(!cartContainer) return;
  cartContainer.innerHTML = "";
  allAddToCartProducts = getItems("cart");
  if(allAddToCartProducts.length === 0){
    cartContainer.innerHTML = "";
    cartContainer.innerHTML = `
          <div class="bg-white border border-slate-200 rounded-lg p-12 text-center max-w-md mx-auto my-8">
        <div class="w-16 h-16 mx-auto mb-4 text-slate-300 flex items-center justify-center">
          <svg class="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path>
          </svg>
        </div>
        <h2 class="text-xl font-semibold text-slate-800 mb-2">Your cart is empty</h2>
        <p class="text-slate-500 text-sm mb-6">Looks like you haven't added anything to your cart yet.</p>
        <a href="index.html" class="inline-flex items-center justify-center bg-teal-700 hover:bg-teal-800 text-white font-medium px-6 py-2.5 rounded-md transition text-sm">
          Start Shopping
        </a>
      </div>
    `;
    return;
  } 
  const addToCartContainer = document.createElement("div");
  addToCartContainer.className = "grid grid-cols-1 lg:grid-cols-3 gap-8 items-start addToCartContainer";
  let outerDiv = document.createElement("div");
  outerDiv.className = "lg:col-span-2 bg-white border border-slate-200 rounded-lg divide-y divide-slate-200 overflow-hidden shadow-sm";
  let payment = document.createElement("div");
  let totalPrice = 0;
  allAddToCartProducts.forEach(({thumbnail, title, price, id}) => {
    totalPrice += price;
    let innerDiv = document.createElement("div");
    innerDiv.className = "p-4 sm:p-6 flex flex-col sm:flex-row items-center gap-4 sm:gap-6 justify-between";
    innerDiv.innerHTML = `
          <div
                class="flex items-center gap-4 w-full sm:w-auto flex-1 min-w-0"
              >
                <div
                  class="w-16 h-16 sm:w-20 sm:h-20 bg-white border border-slate-200 rounded p-1.5 flex items-center justify-center shrink-0"
                >
                  <img
                    src=${thumbnail}
                    alt=${title}
                    class="max-h-full max-w-full object-contain"
                  />
                </div>
                <div class="min-w-0 flex-1">
                  <a
                    href="product-details.html?id=${id}"
                    class="text-sm font-semibold text-slate-900 hover:text-teal-700 line-clamp-2 transition"
                    title=${title}
                  >
                    ${title}
                  </a>
                  <p class="text-xs text-slate-500 mt-1">₹${convertINR(price)} each</p>
                </div>
              </div>
              <div
                class="flex items-center justify-between sm:justify-end gap-4 sm:gap-6 w-full sm:w-auto shrink-0"
              >
                <div
                  class="flex items-center border border-slate-300 rounded bg-white"
                >
                  <button
                    type="button" data-quantity="minus"
                    class="cart-qty-minus p-1.5 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-l transition"
                    aria-label="Decrease quantity"
                  >
                    <svg
                      class="w-3.5 h-3.5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M20 12H4"
                      ></path>
                    </svg>
                  </button>
                  <span
                    class="cart-qty-value w-8 text-center text-xs font-semibold text-slate-800 select-none"
                    >1</span
                  >
                  <button
                    type="button" data-quantity="plus"
                    class="cart-qty-plus p-1.5 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-r transition"
                    aria-label="Increase quantity"
                  >
                    <svg
                      class="w-3.5 h-3.5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M12 4v16m8-8H4"
                      ></path>
                    </svg>
                  </button>
                </div>
                <div class="w-20 text-right">
                  <span class="text-sm font-bold text-slate-900">₹${convertINR(price)}</span>
                </div>
                <button
                  type="button"
                  class="cart-wishlist-btn text-slate-400 hover:text-teal-700 p-1.5 rounded transition"
                  title="Add to Wishlist"
                  aria-label="Add to Wishlist"
                >
                  <svg
                    class="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                    ></path>
                  </svg>
                </button>
                <button
                  type="button"
                  class="cart-remove-btn text-slate-400 hover:text-red-600 p-1.5 rounded transition"
                  title="Remove from cart"
                  aria-label="Remove item"
                >
                  <svg
                    class="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                    ></path>
                  </svg>
                </button>
              </div>
    `;
    
    outerDiv.append(innerDiv);
  })
  payment.innerHTML = `
        <div
            class="bg-white border border-slate-200 rounded-lg p-6 shadow-sm sticky top-24"
          >
            <h2
              class="text-lg font-bold text-slate-900 mb-4 pb-3 border-b border-slate-200"
            >
              Order Summary
            </h2>

            <div
              class="flex items-center justify-between text-base font-semibold text-slate-900 mb-6"
            >
              <span>Total Amount</span>
              <span class="text-xl font-bold text-teal-700">₹${convertINR(totalPrice)}</span>
            </div>

            <button
              type="button"
              id="checkout-btn"
              class="w-full bg-teal-700 hover:bg-teal-800 text-white font-medium py-3 px-4 rounded-md shadow-sm transition text-center"
            >
              Proceed to Checkout
            </button>
          </div>
  `;
  addToCartContainer.append(outerDiv, payment);
  cartContainer.append(addToCartContainer);
  // let cartQuantityPlus = document.querySelectorAll(".cart-qty-plus");
  // let cartQuantityMinus = document.querySelectorAll(".cart-qty-minus");
  // let cartQuantityValue = document.querySelectorAll(".cart-qty-value");
  cartContainer.addEventListener("click", (e) => {
    e.stopPropagation();
    let plus = e.target.closest(".cart-qty-plus");
    let minus = e.target.closest(".cart-qty-minus");
    if(plus){
     count = (count >= 1) ? count + 1 : 1;
      let value = e.target.closest(".cart-qty-value");
      value.textContent = count;
    } 
    if(minus){
     count = (count > 1) ? count - 1 : 1;
      cartQuantityValue.textContent = count;
    } 
  })
}

loadAddToCart();
loadWishlistPage();
loadProductPage();
countWishlist();
addToCartCount();
