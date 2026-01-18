fetch("http://localhost:5000/api/products")
  .then(res => res.json())
  .then(data => {
    const list = document.getElementById("product-list");

    data.forEach(product => {
      const card = `
        <div class="product-card">
          <img src="${product.image}" alt="">
          <h3>${product.name}</h3>
          <p>${product.description}</p>
          <div class="price">Rs. ${product.price}</div>
        </div>
      `;
      list.innerHTML += card;
    });
  })
  .catch(err => console.error(err));
