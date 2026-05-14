import { useState, useEffect, useCallback } from "react";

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
      console.error(err);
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
    <div className="product-container">
      <h2>Catálogo de Productos</h2>

      <button type="button" onClick={loadProducts} disabled={loading}>
        {loading ? "Actualizando..." : "Refrescar"}
      </button>

      {loading && <p>Cargando catálogo...</p>}

      {error && (
        <p style={{ color: "orange" }}>
          {error}. Revisa tu conexión.
        </p>
      )}

      {!loading && !error && products.length === 0 && (
        <p>No hay productos disponibles.</p>
      )}

      <ul>
        {products.map((product) => {
          const finalPrice = calculatePrice(product.price, product.discount);
          const hasDiscount = Number(product.discount) > 0;

          return (
            <li key={product.id}>
              <strong>{product.name}</strong>{" "}
              {hasDiscount && (
                <span>
                  <span style={{ textDecoration: "line-through" }}>
                    {formatCurrency(product.price)}
                  </span>{" "}
                  <span style={{ color: "red" }}>
                    {formatCurrency(finalPrice)}
                  </span>{" "}
                  <small>({product.discount}% de descuento)</small>
                </span>
              )}

              {!hasDiscount && <span>{formatCurrency(finalPrice)}</span>}
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default ProductList;
