# Prueba técnica Frontend - Catálogo de productos

Solución de prueba técnica desarrollada con React + Vite para mostrar un catálogo de productos con carga inicial, manejo de estados, cálculo de descuentos y actualización de información sin recargar la página.

## Objetivo

Implementar las tareas marcadas en el componente `ProductList`, considerando carga de productos, manejo de errores, lógica de negocio para descuentos, actualización manual del catálogo y manejo defensivo de datos.

## Funcionalidades implementadas

- Carga de productos al montar el componente mediante `useEffect`.
- Manejo de estados de carga, error y lista vacía.
- Mensaje de error `"Sin conexión"` cuando falla la API simulada.
- Cálculo de precio final mediante la función `calculatePrice`.
- Visualización del precio original y precio con descuento.
- Precio final en color rojo cuando el producto tiene descuento.
- Botón **Refrescar** para volver a ejecutar la petición sin recargar la página.
- Estado visual de carga durante la actualización del catálogo.
- Manejo defensivo para evitar errores si la respuesta no es un arreglo.
- Formato de moneda con `Intl.NumberFormat`.
- Mejora visual básica con estilos responsivos en CSS.

## Tecnologías utilizadas

- React
- Vite
- JavaScript
- CSS
- Yarn

## Instalación

Instalar dependencias:

```bash
yarn install
```

## Ejecución en desarrollo

Levantar el proyecto en modo desarrollo:

```bash
yarn dev
```

La aplicación se ejecuta por defecto en:

```bash
http://localhost:5173/
```

## Validación

Ejecutar revisión de lint:

```bash
yarn lint
```

Generar build de producción:

```bash
yarn build
```

Ambos comandos fueron ejecutados correctamente durante la validación local.

## Notas técnicas

La API simulada usa `Math.random()` para provocar fallos ocasionales. Esto permite probar el manejo de errores de la interfaz.

Cuando la petición falla, se muestra el mensaje:

```text
Sin conexión. Revisa tu conexión.
```

El botón **Refrescar** permite volver a intentar la carga de productos sin recargar la página completa.

## Estructura principal trabajada

El desarrollo se concentró en el componente `ProductList`, donde se implementaron:

- `useEffect` para la carga inicial.
- `useCallback` para reutilizar la función de carga en el montaje y en el botón de refresco.
- `useState` para administrar productos, carga y errores.
- `calculatePrice` para centralizar el cálculo del precio final.
- Render condicional para mensajes de carga, error y estado vacío.
- Renderizado de productos mediante `.map()`.
