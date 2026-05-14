import { useState, useEffect, useCallback } from "react";
import "./App.css";

// API Simulada
const fetchProducts = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() > 0.1) {
        resolve([
          { id: 1, name: "Bolsa de Lona", price: 450, discount: 10 },
          { id: 2, name: "Gorra Deportiva", price: 200, discount: 0 },
          { id: 3, name: "Tenis Running", price: 1200, discount: 15 },
        ]);
      } else {
        reject("Error al conectar con Magento");
      }
    }, 1000);
  });
};

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const calculatePrice = (price, discount = 0) => {
    const validPrice = Number(price) || 0;
    const validDiscount = Number(discount) || 0;

    if (validDiscount <= 0) {
      return validPrice;
    }

    return validPrice - validPrice * (validDiscount / 100);
  };

  const formatCurrency = (value) => {
    return new Intl.NumberFormat("es-MX", {
      style: "currency",
      currency: "MXN",
    }).format(value);
  };

  const loadProducts = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetchProducts();
      setProducts(Array.isArray(response) ? response : []);
    } catch (err) {
      setProducts([]);
      setError("Sin conexión");
      console.error("Error al cargar productos:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timerId = setTimeout(() => {
      loadProducts();
    }, 0);

    return () => clearTimeout(timerId);
  }, [loadProducts]);

  return (
    <main className="page">
      <section className="product-container">
        <div className="header">
          <div>
            <p className="eyebrow">Prueba técnica React + Vite</p>
            <h2>Catálogo de Productos</h2>
          </div>

          <button
            className="refresh-button"
            type="button"
            onClick={loadProducts}
            disabled={loading}
          >
            {loading ? "Actualizando..." : "Refrescar"}
          </button>
        </div>

        {loading && <p className="status-message">Cargando catálogo...</p>}

        {error && (
          <p className="error-message">
            {error}. Revisa tu conexión.
          </p>
        )}

        {!loading && !error && products.length === 0 && (
          <p className="status-message">No hay productos disponibles.</p>
        )}

        <ul className="product-list">
          {products.map((product) => {
            const finalPrice = calculatePrice(product.price, product.discount);
            const hasDiscount = Number(product.discount) > 0;

            return (
              <li className="product-card" key={product.id}>
                <div>
                  <h3>{product.name}</h3>

                  {hasDiscount && (
                    <span className="discount-badge">
                      {product.discount}% de descuento
                    </span>
                  )}
                </div>

                <div className="price-container">
                  {hasDiscount && (
                    <span className="original-price">
                      {formatCurrency(product.price)}
                    </span>
                  )}

                  <span className={hasDiscount ? "discount-price" : "price"}>
                    {formatCurrency(finalPrice)}
                  </span>
                </div>
              </li>
            );
          })}
        </ul>
      </section>
    </main>
  );
};

export default ProductList;
