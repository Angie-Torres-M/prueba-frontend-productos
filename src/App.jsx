import React, { useState, useEffect } from "react";

// API Simulada
const fetchProducts = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() > 0.1) {
        resolve([
          { id: 1, name: "Bolsa de Lona", price: 450, discount: 10 }, // 10% de descuento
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
  const [products, setProducts] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // TAREA 1: Implementar el useEffect para cargar los productos al montar el componente.
  // TAREA 2: Manejar el estado de error y mostrar "Sin conexión" si falla.

  // TAREA 3 (Lógica de Negocio): Crear una función "calculatePrice" que reciba
  // el precio y el descuento, y retorne el valor final.
  // Si hay descuento, el precio debe mostrarse en rojo.

  // TAREA 4 (PWA/UX): Implementar un botón de "Refrescar" que vuelva a ejecutar
  // la petición sin recargar la página completa, asegurando que el estado
  // de "loading" sea visible durante el proceso.

  return (
    <div className="product-container">
      <h2>Catálogo de Productos</h2>

      {loading && <p>Cargando catálogo...</p>}
      {error && <p style={{ color: "orange" }}>{error}. Revisa tu conexión.</p>}

      <ul>
        {/* TAREA 5 (Seguridad): Evitar que la app truene si 'products' es null */}
        {products &&
          products.map((product) => (
            <li key={product.id}>
              {product.name} -
              {/* Aquí debería mostrarse el precio final usando la lógica de la TAREA 3 */}
              <span> ${product.price}</span>
            </li>
          ))}
      </ul>

      {/* Insertar aquí el botón de la TAREA 4 */}
    </div>
  );
};

export default ProductList;
