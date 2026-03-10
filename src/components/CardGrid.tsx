import React from 'react';

export interface Product {
  id: number;
  name: string;
  price: number;
  tag: string;
  img: string;
  desc: string;
}

const products: Product[] = [
  {
    id: 1,
    name: 'Floral Patch Jacket',
    price: 58,
    tag: 'Apparel',
    img: 'images/download (5).jpeg',
    desc: 'A handcrafted floral patch sewn onto a durable denim jacket.',
  },
  {
    id: 2,
    name: 'Minimal Wave Tee',
    price: 34,
    tag: 'Apparel',
    img: 'images/download (5).jpeg',
    desc: 'Soft cotton tee with subtle embroidered wave motif.',
  },
  {
    id: 1,
    name: 'Floral Patch Jacket',
    price: 58,
    tag: 'Apparel',
    img: 'images/download (5).jpeg',
    desc: 'A handcrafted floral patch sewn onto a durable denim jacket.',
  },
  {
    id: 2,
    name: 'Minimal Wave Tee',
    price: 34,
    tag: 'Apparel',
    img: 'images/download (5).jpeg',
    desc: 'Soft cotton tee with subtle embroidered wave motif.',
  },
  {
    id: 1,
    name: 'Floral Patch Jacket',
    price: 58,
    tag: 'Apparel',
    img: 'images/download (5).jpeg',
    desc: 'A handcrafted floral patch sewn onto a durable denim jacket.',
  },
  {
    id: 2,
    name: 'Minimal Wave Tee',
    price: 34,
    tag: 'Apparel',
    img: 'images/download (5).jpeg',
    desc: 'Soft cotton tee with subtle embroidered wave motif.',
  },
  {
    id: 1,
    name: 'Floral Patch Jacket',
    price: 58,
    tag: 'Apparel',
    img: 'images/download (5).jpeg',
    desc: 'A handcrafted floral patch sewn onto a durable denim jacket.',
  },
  {
    id: 2,
    name: 'Minimal Wave Tee',
    price: 34,
    tag: 'Apparel',
    img: 'images/download (5).jpeg',
    desc: 'Soft cotton tee with subtle embroidered wave motif.',
  },
  // ... rest of products ...
];

const CardGrid: React.FC = () => (
  <div className="row justify-content-start" id="card-container">
    {products.map((product) => (
      <div className="col-12 col-sm-6 col-md-4 col-lg-3 mb-4" key={product.id}>
        <div
          className="card h-100 d-flex flex-column align-items-center justify-content-center mx-auto"
          style={{ maxWidth: '20rem' }}
        >
          <img
            src={product.img}
            className="card-img-top mx-auto d-block"
            alt={product.name}
            style={{
              width: '100%',
              maxHeight: '300px',
              objectFit: 'cover',
              borderRadius: '1rem',
              marginTop: '1rem',
            }}
          />
          <div className="card-body text-center">
            <h5 className="card-title">{product.name}</h5>
            <p className="card-text">{product.desc}</p>
            <p className="card-text">
              <strong>${product.price}</strong>
            </p>
            <button
              className="btn btn-primary add-to-cart"
              data-id={product.id}
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    ))}
  </div>
);

export default CardGrid;
