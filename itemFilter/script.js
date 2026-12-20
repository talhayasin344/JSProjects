const btn = document.querySelectorAll("button[data-cat]")
const itemWrapper = document.querySelector(".itemShow")

const products = [
  // Groceries
  {
    id: 1,
    name: "Extra Virgin Olive Oil",
    category: "Groceries",
    image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=500"
  },
  {
    id: 2,
    name: "Spaghetti Pasta",
    category: "Groceries",
    image: "https://images.unsplash.com/photo-1551462147-ff29053bfc14?w=500"
  },
  {
    id: 3,
    name: "Orange Juice",
    category: "Groceries",
    image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=500"
  },
  {
    id: 4,
    name: "Fresh Tomatoes",
    category: "Groceries",
    image: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=500"
  },

  // Beauty
  {
    id: 5,
    name: "Sunscreen Lotion",
    category: "Beauty",
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=500"
  },
  {
    id: 6,
    name: "Face Moisturizer",
    category: "Beauty",
    image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=500"
  },
  {
    id: 7,
    name: "Perfume",
    category: "Beauty",
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=500"
  },
  {
    id: 8,
    name: "Toothpaste",
    category: "Beauty",
    image: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=500"
  },

  // Electronics
  {
    id: 9,
    name: "Computer Keyboard",
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500"
  },
  {
    id: 10,
    name: "Power Bank",
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1609592424834-1c4f3d1a2a4c?w=500"
  },
  {
    id: 11,
    name: "Smart Watch",
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
  },
  {
    id: 12,
    name: "Bluetooth Speaker",
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500"
  },

  // Clothing
  {
    id: 13,
    name: "Hoodie",
    category: "Clothing",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500"
  },
  {
    id: 14,
    name: "Baseball Cap",
    category: "Clothing",
    image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=500"
  },
  {
    id: 15,
    name: "Leather Sandals",
    category: "Clothing",
    image: "https://images.unsplash.com/photo-1603487742131-4160ec999306?w=500"
  },
  {
    id: 16,
    name: "Winter Jacket",
    category: "Clothing",
    image: "https://images.unsplash.com/photo-1544923246-77307dd654cb?w=500"
  },

  // Home
  {
    id: 17,
    name: "Bread Toaster",
    category: "Home",
    image: "https://images.unsplash.com/photo-1585238342024-78d387f4a707?w=500"
  },
  {
    id: 18,
    name: "Water Bottle",
    category: "Home",
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500"
  },
  {
    id: 19,
    name: "Bedsheet Set",
    category: "Home",
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=500"
  },
  {
    id: 20,
    name: "Frying Pan",
    category: "Home",
    image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=500"
  }
];

function renderItem(item) {
    let card = document.createElement("article")
    card.classList.add("card")
    card.dataset.id = item.id

    let img = document.createElement("img")
    img.setAttribute("src", item.image)
    img.setAttribute("alt", item.name)
    img.setAttribute("loading", "lazy")
    img.classList.add("imgName")

    let body = document.createElement("div")
    body.classList.add("card-body")

    let category = document.createElement("span")
    category.classList.add("card-category")
    category.textContent = item.category

    let title = document.createElement("h2")
    title.classList.add("card-title")
    title.textContent = item.name

    body.append(category, title)
    card.append(img, body)
    itemWrapper.appendChild(card)
}

btn.forEach((button) => {
    button.addEventListener("click", () => {
        btn.forEach((b) => b.classList.remove("active"))
        button.classList.add("active")
        itemWrapper.innerHTML = ""

        let filtered = products.filter((disc) => disc.category == button.dataset.cat)
        if (button.dataset.cat == "All") {
            products.map((item) => {
                renderItem(item)
            })
        } else if (filtered) {
            filtered.map((item) => {
                renderItem(item)
            })
        }
    })
})

products.map((item) => {
    renderItem(item)
})