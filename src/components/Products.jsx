const Products = () => {
  const items = [
    { img: "/public/images/1735866555276ae6f455e5344e92e82a5f7b1a819f_thumbnail_900x.jpg", title: "Red Runner", price: "$120"},
    { img: "/public/images/R.jpg", title: "Black Max", price: "$150" },
    { img: "/public/images/imgi_16_312553_02_sv01_1500x_0fefa035-8fc3-472b-8a58-04e19a5de753_1024x.webp", title: "Sky Boost", price: "$140" },
    { img: "/public/images/1735866555276ae6f455e5344e92e82a5f7b1a819f_thumbnail_900x.jpg", title: "Red Runner", price: "$120"},
    { img: "/public/images/R.jpg", title: "Black Max", price: "$150" },
    { img: "/public/images/imgi_16_312553_02_sv01_1500x_0fefa035-8fc3-472b-8a58-04e19a5de753_1024x.webp", title: "Sky Boost", price: "$140" },
  ];

  return (
    <section className="products container">
      <h2>Our Latest Shoes</h2>

      <div className="product-grid">
        {items.map((item, index) => (
          <div className="product-card" key={index}>
            <img src={item.img} alt={item.title} />
            <h3>{item.title}</h3>
            <p>{item.price}</p>
            <button className="btn-primary">Buy Now</button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Products;
