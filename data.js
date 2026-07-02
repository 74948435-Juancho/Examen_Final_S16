
const productosTecnologicos = [
    {
        id: 1,
        nombre: "Laptop Pro X15",
        precio: 1299.99,
        imagen: "img/productos/laptop-pro-x15-800.jpg",
        imagenSrcset: "img/productos/laptop-pro-x15-480.jpg 480w, img/productos/laptop-pro-x15-800.jpg 800w",
        imagenFull: "img/productos/laptop-pro-x15-full.jpg",
        categoria: "Laptops",
        descripcion: "Procesador de última generación, 16GB RAM, 512GB SSD. Ideal para desarrollo y diseño."
    },
    {
        id: 2,
        nombre: "Mouse Gamer RGB Astro",
        precio: 49.99,
        imagen: "img/productos/mouse-gamer-rgb-astro-800.jpg",
        imagenSrcset: "img/productos/mouse-gamer-rgb-astro-480.jpg 480w, img/productos/mouse-gamer-rgb-astro-800.jpg 800w",
        imagenFull: "img/productos/mouse-gamer-rgb-astro-full.jpg",
        categoria: "Periféricos",
        descripcion: "Sensor óptico de 16000 DPI, switches mecánicos y retroiluminación RGB personalizada."
    },
    {
        id: 3,
        nombre: "Monitor UltraWide 34",
        precio: 449.99,
        imagen: "img/productos/monitor-ultrawide-34-800.jpg",
        imagenSrcset: "img/productos/monitor-ultrawide-34-480.jpg 480w, img/productos/monitor-ultrawide-34-800.jpg 800w, img/productos/monitor-ultrawide-34-1200.jpg 1200w",
        imagenFull: "img/productos/monitor-ultrawide-34-full.jpg",
        categoria: "Monitores",
        descripcion: "Resolución QHD, 144Hz de tasa de refresco para una fluidez total en tu espacio de trabajo."
    },
    {
        id: 4,
        nombre: "Teclado Mecánico G-Pro",
        precio: 89.99,
        imagen: "img/productos/teclado-mecanico-gpro-800.png",
        imagenSrcset: "img/productos/teclado-mecanico-gpro-480.png 480w, img/productos/teclado-mecanico-gpro-800.png 800w, img/productos/teclado-mecanico-gpro-1200.png 1200w",
        imagenFull: "img/productos/teclado-mecanico-gpro-full.png",
        categoria: "Periféricos",
        descripcion: "Formato TKL, switches Blue táctiles, cable tipo C desmontable."
    },
    {
        id: 5,
        nombre: "Auriculares Wireless Quantum",
        precio: 119.99,
        imagen: "img/productos/auriculares-wireless-quantum-full.png",
        imagenSrcset: "",
        imagenFull: "img/productos/auriculares-wireless-quantum-full.png",
        categoria: "Audio",
        descripcion: "Sonido envolvente 7.1, micrófono con cancelación de ruido y batería de 30 horas."
    },
    {
        id: 6,
        nombre: "Disco Sólido SSD NVMe 1TB",
        precio: 79.99,
        imagen: "img/productos/disco-solido-ssd-800.jpg",
        imagenSrcset: "img/productos/disco-solido-ssd-480.jpg 480w, img/productos/disco-solido-ssd-800.jpg 800w",
        imagenFull: "img/productos/disco-solido-ssd-full.jpg",
        categoria: "Componentes",
        descripcion: "Velocidades de lectura de hasta 3500 MB/s. Almacenamiento ultra rápido."
    },
    {
        id: 7,
        nombre: "Laptop Lenovo LOQ 15",
        precio: 1050.00,
        imagen: "img/productos/laptop-loq-800.jpg",
        imagenSrcset: "img/productos/laptop-loq-480.jpg 480w, img/productos/laptop-loq-800.jpg 800w",
        imagenFull: "img/productos/laptop-loq-full.jpg",
        categoria: "Laptops",
        descripcion: "Chasis térmico avanzado, procesador i7 y compatibilidad perfecta para entornos de desarrollo y dual-boot con distros Linux."
    },
    {
        id: 8,
        nombre: "Mouse MOBA Pro 12-Botones",
        precio: 65.50,
        imagen: "img/productos/mouse-moba-800.png",
        imagenSrcset: "img/productos/mouse-moba-480.png 480w, img/productos/mouse-moba-800.png 800w",
        imagenFull: "img/productos/mouse-moba-full.png",
        categoria: "Periféricos",
        descripcion: "Diseño ergonómico con panel lateral de 12 botones. Optimizado para macros rápidos y tiempos de respuesta bajos, perfecto para dominar en Dota 2."
    },
    {
        id: 9,
        nombre: "Tarjeta Gráfica RTX 4070 Ti",
        precio: 850.00,
        imagen: "img/productos/rtx4070-800.jpg",
        imagenSrcset: "img/productos/rtx4070-480.jpg 480w, img/productos/rtx4070-800.jpg 800w",
        imagenFull: "img/productos/rtx4070-full.jpg",
        categoria: "Componentes",
        descripcion: "Potencia bruta para gaming en 4K y rendimiento acelerado para entrenamiento de modelos de Inteligencia Artificial."
    },
    {
        id: 10,
        nombre: "Monitor Gaming 24' 165Hz",
        precio: 199.99,
        imagen: "img/productos/monitor-24-800.jpg",
        imagenSrcset: "img/productos/monitor-24-480.jpg 480w, img/productos/monitor-24-800.jpg 800w",
        imagenFull: "img/productos/monitor-24-full.jpg",
        categoria: "Monitores",
        descripcion: "Panel IPS con 1ms de respuesta. Tamaño ideal para competiciones de eSports sin perder el rastro de la acción."
    },
    {
        id: 11,
        nombre: "Micrófono Condensador Streamer",
        precio: 115.00,
        imagen: "img/productos/microfono-stream-800.jpg",
        imagenSrcset: "img/productos/microfono-stream-480.jpg 480w, img/productos/microfono-stream-800.jpg 800w",
        imagenFull: "img/productos/microfono-stream-full.jpg",
        categoria: "Audio",
        descripcion: "Captura de voz con patrón cardioide, filtro antipop integrado y conexión USB Plug & Play."
    },
    {
        id: 12,
        nombre: "Memoria RAM 32GB (2x16) DDR5",
        precio: 135.00,
        imagen: "img/productos/ram-ddr5-800.jpg",
        imagenSrcset: "img/productos/ram-ddr5-480.jpg 480w, img/productos/ram-ddr5-800.jpg 800w",
        imagenFull: "img/productos/ram-ddr5-full.jpg",
        categoria: "Componentes",
        descripcion: "Frecuencias ultrarrápidas de 6000MHz. Perfecta para multitarea pesada y análisis de grandes bases de datos estadísticas."
    },
    {
        id: 13,
        nombre: "iPhone 15 Pro Max 256GB",
        precio: 1199.00,
        imagen: "img/productos/iphone15-800.jpg",
        imagenSrcset: "img/productos/iphone15-480.jpg 480w, img/productos/iphone15-800.jpg 800w",
        imagenFull: "img/productos/iphone15-full.jpg",
        categoria: "Celulares",
        descripcion: "Chip A17 Pro y chasis de titanio. Su rendimiento gráfico es perfecto para correr Mobile Legends: Bang Bang a máxima tasa de refresco y sin caídas de FPS."
    },
    {
        id: 14,
        nombre: "MacBook Pro M3 Max 14'",
        precio: 3199.00,
        imagen: "img/productos/macbook-m3-800.jpg",
        imagenSrcset: "img/productos/macbook-m3-480.jpg 480w, img/productos/macbook-m3-800.jpg 800w",
        imagenFull: "img/productos/macbook-m3-full.jpg",
        categoria: "Laptops",
        descripcion: "Potencia desatada para ingeniería. Su GPU unificada la hace una máquina excelente para entrenar modelos de Machine Learning y Deep Learning localmente."
    },
    {
        id: 15,
        nombre: "Samsung Galaxy S24 Ultra",
        precio: 1299.00,
        imagen: "img/productos/s24ultra-800.jpg",
        imagenSrcset: "img/productos/s24ultra-480.jpg 480w, img/productos/s24ultra-800.jpg 800w",
        imagenFull: "img/productos/s24ultra-full.jpg",
        categoria: "Celulares",
        descripcion: "Pantalla AMOLED de 6.8' y S Pen integrado. Un equipo todoterreno de alta gama para productividad intensiva y fotografía impulsada por inteligencia artificial."
    },
    {
        id: 16,
        nombre: "iPad Pro 11' M4",
        precio: 999.00,
        imagen: "img/productos/ipad-pro-800.jpg",
        imagenSrcset: "img/productos/ipad-pro-480.jpg 480w, img/productos/ipad-pro-800.jpg 800w",
        imagenFull: "img/productos/ipad-pro-full.jpg",
        categoria: "Tablets",
        descripcion: "Pantalla Ultra Retina XDR. Con el Apple Pencil, es la herramienta definitiva para resolver problemas de Geometría Analítica o Matemáticas Discretas directamente en la pantalla."
    },
    {
        id: 17,
        nombre: "ASUS ROG Phone 8 Pro",
        precio: 1099.00,
        imagen: "img/productos/rog-phone-800.jpg",
        imagenSrcset: "img/productos/rog-phone-480.jpg 480w, img/productos/rog-phone-800.jpg 800w",
        imagenFull: "img/productos/rog-phone-full.jpg",
        categoria: "Celulares",
        descripcion: "El celular gamer por excelencia. Cuenta con gatillos hápticos y refrigeración avanzada AeroActive para mantener las temperaturas bajas en sesiones competitivas."
    },
    {
        id: 18,
        nombre: "AirPods Pro (2.ª generación)",
        precio: 249.00,
        imagen: "img/productos/airpods-pro-800.jpg",
        imagenSrcset: "img/productos/airpods-pro-480.jpg 480w, img/productos/airpods-pro-800.jpg 800w",
        imagenFull: "img/productos/airpods-pro-full.jpg",
        categoria: "Audio",
        descripcion: "Cancelación activa de ruido el doble de potente. Ideal para aislar el sonido externo y concentrarte estudiando durante viajes largos, como la ruta de Arequipa a Lima."
    }
];
