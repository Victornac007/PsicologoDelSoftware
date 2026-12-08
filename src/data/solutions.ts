export type PainCategoryId =
  | 'all'
  | 'mercadolibre'
  | 'pos-ventas'
  | 'inventario-bodega'
  | 'logistica-terreno'
  | 'reservas-comercio';

export interface OperationalMetric {
  value: string;
  label: string;
  timeframe: string;
}

export interface SolutionCase {
  id: string;
  rank: number;
  name: string;
  shortName: string;
  tagline: string;
  url: string;
  category: Exclude<PainCategoryId, 'all'>;
  categoryLabel: string;
  industry: string;
  featuredTier: 'primary' | 'secondary' | 'catalog';
  featuredNote?: string;
  entrepreneurPain: string;
  softwareSolution: string;
  diagnosticSummary: string;
  keyFlows: string[];
  metrics: OperationalMetric[];
  symptomIds: string[];
  imageUrl?: string;
  imageAlt: string;
  visualVariant?: 'coconova' | 'fiostyle';
}

export interface CategoryFilterOption {
  id: PainCategoryId;
  label: string;
}

export interface DiagnosticSymptom {
  id: string;
  label: string;
  area: string;
}

export interface MethodStep {
  number: string;
  title: string;
  summary: string;
  deliverable: string;
}

export const CATEGORY_FILTERS: CategoryFilterOption[] = [
  { id: 'all', label: 'Todas las soluciones' },
  { id: 'mercadolibre', label: 'Mercado Libre y Multicuenta' },
  { id: 'pos-ventas', label: 'Ventas y POS' },
  { id: 'inventario-bodega', label: 'Inventario y Bodega' },
  { id: 'logistica-terreno', label: 'Logística en Terreno' },
  { id: 'reservas-comercio', label: 'Reservas y E-commerce' },
];

export const DIAGNOSTIC_SYMPTOMS: DiagnosticSymptom[] = [
  {
    id: 'multi-meli',
    label: 'Replicar publicaciones entre varias cuentas de Mercado Libre quita horas',
    area: 'Mercado Libre',
  },
  {
    id: 'pos-desorden',
    label: 'Caja, comisiones y ventas de sucursales no cuadran en tiempo real',
    area: 'Punto de Venta',
  },
  {
    id: 'bodega-picking',
    label: 'Despachos lentos y errores armando pedidos de distintas cuentas',
    area: 'Bodega',
  },
  {
    id: 'stock-reactivo',
    label: 'Quiebres de stock inesperados o compras a proveedores hechas a ojo',
    area: 'Inventario',
  },
  {
    id: 'terreno-sin-traza',
    label: 'Equipos técnicos en terreno sin trazabilidad QR, rutas ni permisos ordenados',
    area: 'Logística',
  },
  {
    id: 'reservas-whatsapp',
    label: 'Pedidos, eventos o ventas por WhatsApp se pierden en chats manuales',
    area: 'Comercio y Reservas',
  },
];

export const HERO_PROOF_METRICS = [
  {
    value: '7',
    unit: 'apps reales',
    detail: 'En producción resolviendo operaciones diarias',
  },
  {
    value: '-78%',
    unit: 'carga manual',
    detail: 'Menos tiempo en tareas repetitivas por equipo',
  },
  {
    value: '0',
    unit: 'planillas rotas',
    detail: 'Sincronización viva entre ventas, bodega y caja',
  },
  {
    value: '360°',
    unit: 'trazabilidad',
    detail: 'Desde el proveedor hasta el despacho o retiro final',
  },
];

export const METHOD_STEPS: MethodStep[] = [
  {
    number: '01',
    title: 'Diagnóstico del dolor operativo',
    summary:
      'Auditamos dónde se fugan horas, margen y calma cada semana. Sin reuniones eternas ni software inflado que nadie usa.',
    deliverable: 'Mapa de fricciones y flujo crítico en 48 h',
  },
  {
    number: '02',
    title: 'Arquitectura exacta sin fricción',
    summary:
      'Construimos herramientas rápidas pensadas para el operador real: bodegueros, encargadas de caja, técnicos en terreno y vendedores multicuenta.',
    deliverable: 'Aplicación web lista para escritorio y móvil',
  },
  {
    number: '03',
    title: 'Despliegue y control medible',
    summary:
      'Conectamos la solución a tus canales reales —Mercado Libre, Google Sheets, WhatsApp o Google Maps— para que el retorno se note desde la primera semana.',
    deliverable: 'Operación en vivo con métricas claras',
  },
];

export const SOLUTIONS_CATALOG: SolutionCase[] = [
  {
    id: 'replicador-meli',
    rank: 1,
    name: 'Replicador Multicuenta MLC',
    shortName: 'Replicador MLC',
    tagline:
      'Clonación, administración e importación masiva de publicaciones para empresas que operan múltiples cuentas de Mercado Libre.',
    url: 'https://ferrehouse-meli.vercel.app/',
    category: 'mercadolibre',
    categoryLabel: 'Mercado Libre y Multicuenta',
    industry: 'E-commerce Multicuenta',
    featuredTier: 'primary',
    featuredNote: 'Producto Principal · Alta ventaja competitiva y baja competencia en el mercado',
    entrepreneurPain:
      'Copiar manualmente cientos de títulos, fotos, variantes, atributos técnicos y precios entre varias cuentas de Mercado Libre consume jornadas enteras y dispara errores de publicación o pausas.',
    softwareSolution:
      'Centraliza la administración multicuenta de Mercado Libre Chile (MLC) para importar, normalizar y replicar catálogos completos en bloque en cuestión de minutos con reglas consistentes.',
    diagnosticSummary:
      'Las empresas que escalan con varias cuentas en Mercado Libre chocan siempre contra el mismo techo operativo: duplicar trabajo humano por cada tienda. Este sistema elimina el cuello de botella y convierte el catálogo en un activo replicable al instante.',
    keyFlows: [
      'Conexión y cambio ágil entre múltiples cuentas de Mercado Libre sin sesiones cruzadas.',
      'Importación masiva y replicación de fichas completas con variantes, imágenes y precios ajustables.',
      'Validación previa de atributos obligatorios para evitar rechazos y retrabajos en publicaciones.',
    ],
    metrics: [
      {
        value: '-85%',
        label: 'Tiempo de publicación',
        timeframe: 'De horas manuales a minutos por lote',
      },
      {
        value: '99.4%',
        label: 'Consistencia de catálogo',
        timeframe: 'Menos errores de SKU, precio y variantes',
      },
      {
        value: 'N×',
        label: 'Escala multicuenta',
        timeframe: 'Crece nuevas tiendas sin multiplicar personal',
      },
    ],
    symptomIds: ['multi-meli'],
    imageUrl: '/src/assets/images/case_replicador_mlc_1796746186299.jpg',
    imageAlt:
      'Composición arquitectónica minimalista representando sincronización multicuenta ordenada en paralelo',
  },
  {
    id: 'pos-internacional-unificado',
    rank: 2,
    name: 'POS Internacional Unificado',
    shortName: 'POS Unificado',
    tagline:
      'Punto de venta ágil con sincronización automática a Google Sheets, cálculo de comisiones y tablero en vivo para encargados.',
    url: 'https://ferrehouse-pos-cl.vercel.app/',
    category: 'pos-ventas',
    categoryLabel: 'Ventas y POS',
    industry: 'Retail y Sucursales',
    featuredTier: 'secondary',
    featuredNote: 'Segundo Producto Destacado · Control total de ventas y comisiones en tiempo real',
    entrepreneurPain:
      'Cierres de caja lentos, ventas anotadas en cuadernos o planillas desactualizadas, errores al calcular comisiones del equipo y nula visibilidad para la encargada durante el día.',
    softwareSolution:
      'Unifica el cobro en mesón con sincronización inmediata hacia Google Sheets, liquidación automática de comisiones por vendedor y un panel en vivo para supervisar la operación al segundo.',
    diagnosticSummary:
      'Cuando un negocio crece o coordina puntos de venta internacionales, el desfase entre lo que se vende y lo que ve la gerencia cuesta dinero todos los días. Este POS convierte cada venta en dato limpio al instante.',
    keyFlows: [
      'Registro veloz de ventas en mostrador pensado para alto tráfico y cero curva de aprendizaje.',
      'Sincronización bidireccional y transparente con Google Sheets para auditoría y reportes.',
      'Cálculo automático de comisiones y vista en tiempo real para encargada y dirección.',
    ],
    metrics: [
      {
        value: '-70%',
        label: 'Tiempo de cierre diario',
        timeframe: 'Arqueo y cuadratura sin transcripción manual',
      },
      {
        value: '100%',
        label: 'Comisiones trazables',
        timeframe: 'Cero disputas o errores de cálculo semanal',
      },
      {
        value: 'En vivo',
        label: 'Panel de supervisión',
        timeframe: 'Visibilidad inmediata de caja desde cualquier lugar',
      },
    ],
    symptomIds: ['pos-desorden'],
    imageUrl: '/src/assets/images/case_pos_unificado_1796746183327.jpg',
    imageAlt:
      'Mostrador arquitectónico minimalista con terminal de punto de venta negro mate sobre travertino blanco',
  },
  {
    id: 'picking-ferrehouse',
    rank: 3,
    name: 'Picking FerreHouse',
    shortName: 'Picking Bodega',
    tagline:
      'Consolidador inteligente de órdenes de picking y envíos para múltiples cuentas de Mercado Libre con impresión para bodega y exportación Excel.',
    url: 'https://ferrehousepicking.vercel.app/',
    category: 'inventario-bodega',
    categoryLabel: 'Inventario y Bodega',
    industry: 'Fulfillment y Bodega',
    featuredTier: 'catalog',
    entrepreneurPain:
      'Bodegueros recorriendo pasillos varias veces por pedidos fragmentados entre distintas cuentas de Mercado Libre, provocando atrasos en despachos y envíos equivocados.',
    softwareSolution:
      'Consolida todas las órdenes de múltiples cuentas en listas unificadas de picking listas para imprimir en bodega y exportar a Excel en un clic.',
    diagnosticSummary:
      'El caos de despacho no es falta de esfuerzo del equipo, sino información fragmentada. Consolidar el picking multicuenta ordena el piso de bodega desde la primera mañana.',
    keyFlows: [
      'Agrupación automática de productos repetidos entre órdenes de distintas cuentas.',
      'Generación de hojas de picking claras y legibles optimizadas para impresión en bodega.',
      'Exportación estructurada a Excel para control de despacho y respaldo administrativo.',
    ],
    metrics: [
      {
        value: '-65%',
        label: 'Recorrido en bodega',
        timeframe: 'Consolidación por SKU antes de embalar',
      },
      {
        value: '-90%',
        label: 'Errores de despacho',
        timeframe: 'Menos reclamos y penalizaciones de reputación',
      },
    ],
    symptomIds: ['multi-meli', 'bodega-picking'],
    imageUrl: '/src/assets/images/case_picking_bodega_1796746188206.jpg',
    imageAlt:
      'Estanterías de bodega minimalistas en acero blanco con cajas logísticas organizadas simétricamente',
  },
  {
    id: 'si360-smart-inventory',
    rank: 4,
    name: 'SI360 Smart Inventory',
    shortName: 'SI360 Inventario',
    tagline:
      'Gestión inteligente de inventario con reposición predictiva y automatización directa de pedidos por WhatsApp.',
    url: 'https://smart-inventory-beta-smoky.vercel.app/',
    category: 'inventario-bodega',
    categoryLabel: 'Inventario y Bodega',
    industry: 'Abastecimiento y Retail',
    featuredTier: 'catalog',
    entrepreneurPain:
      'Descubrir que el producto estrella se agotó justo cuando el cliente quiere comprar, o inmovilizar capital comprando stock de más por falta de alertas anticipadas.',
    softwareSolution:
      'Analiza rotación y niveles mínimos para generar sugerencias de pedido predictivo y disparar órdenes claras a proveedores directamente vía WhatsApp.',
    diagnosticSummary:
      'El inventario reactivo drena liquidez por dos lados: ventas perdidas y sobrestock. SI360 convierte el control de bodega en decisiones anticipadas y automáticas.',
    keyFlows: [
      'Alertas tempranas de reposición basadas en velocidad de salida y umbrales críticos.',
      'Generación asistida de pedidos predictivos con cantidades recomendadas por proveedor.',
      'Envío automatizado y formateado de órdenes de reposición directamente por WhatsApp.',
    ],
    metrics: [
      {
        value: '-55%',
        label: 'Quiebres de stock',
        timeframe: 'Reposición anticipada antes del agotamiento',
      },
      {
        value: '3×',
        label: 'Velocidad de compra',
        timeframe: 'Pedidos listos por WhatsApp sin redactar planillas',
      },
    ],
    symptomIds: ['stock-reactivo', 'bodega-picking'],
    imageUrl: '/src/assets/images/case_smart_inventory_1796746188394.jpg',
    imageAlt:
      'Prismas geométricos en piedra blanca y aluminio grafito en progresión analítica sobre hormigón claro',
  },
  {
    id: 'vigia-ops',
    rank: 5,
    name: 'VigiaOps',
    shortName: 'VigiaOps',
    tagline:
      'Plataforma logística mobile-first para mantenimiento técnico de accesos y equipos críticos con inventario QR, permisos, facturación y rutas en Google Maps.',
    url: 'https://vigia360-chi.vercel.app/',
    category: 'logistica-terreno',
    categoryLabel: 'Logística en Terreno',
    industry: 'Servicios Técnicos e Infraestructura',
    featuredTier: 'catalog',
    entrepreneurPain:
      'Técnicos en terreno trabajando con papeles sueltos, rutas mal planificadas, historial perdido de puertas de emergencia o equipos críticos y facturación retrasada semanas.',
    softwareSolution:
      'Centraliza toda la operación en terreno desde el móvil: escaneo de inventario QR, permisos de trabajo digitales, planificación de rutas con Google Maps y paso directo a facturación.',
    diagnosticSummary:
      'En mantenimiento crítico, un informe extraviado paraliza el cobro y expone al cliente a fallas de seguridad. VigiaOps unifica campo, despacho y administración en una sola línea de verdad.',
    keyFlows: [
      'Escaneo QR de puertas de emergencia, accesos comerciales y equipos críticos con historial técnico.',
      'Emisión digital de permisos de trabajo y evidencia fotográfica en terreno desde el celular.',
      'Ruteo optimizado con Google Maps y cierre administrativo directo hacia facturación.',
    ],
    metrics: [
      {
        value: '-60%',
        label: 'Tiempo de reporte técnico',
        timeframe: 'Cierre en terreno sin transcripción en oficina',
      },
      {
        value: '100%',
        label: 'Trazabilidad por QR',
        timeframe: 'Historial completo por activo y permiso firmado',
      },
    ],
    symptomIds: ['terreno-sin-traza'],
    imageUrl: '/src/assets/images/case_vigia_ops_1796746185607.jpg',
    imageAlt:
      'Manilla de acero cepillado y lector de acceso negro mate montados sobre muro arquitectónico de hormigón blanco',
  },
  {
    id: 'coconova43',
    rank: 6,
    name: 'CocoNova43',
    shortName: 'CocoNova43',
    tagline:
      'Sistema integral para bebidas artesanales de coco: pedidos con retiro o delivery en tiempo real, contratación de barra móvil para eventos y gestión interna.',
    url: 'https://coconova43.vercel.app/',
    category: 'reservas-comercio',
    categoryLabel: 'Reservas y E-commerce',
    industry: 'Gastronomía y Eventos',
    featuredTier: 'catalog',
    entrepreneurPain:
      'Pedidos de retiro, entregas a domicilio y cotizaciones de eventos mezclados en mensajes sueltos que saturan la atención y hacen perder reservas en horas punta.',
    softwareSolution:
      'Integra venta con retiro en local, seguimiento de delivery en tiempo real, reserva de barra móvil para cumpleaños o festivales y panel unificado de operación.',
    diagnosticSummary:
      'Cuando una marca gastronómica combina atención diaria y eventos corporativos, necesita un solo flujo que ordene al cliente y al equipo al mismo tiempo.',
    keyFlows: [
      'Compra directa con elección entre retiro en local o delivery con seguimiento en vivo.',
      'Flujo dedicado para cotizar y reservar barra móvil de eventos sin fricción.',
      'Control operativo centralizado de pedidos y agenda desde un único sistema.',
    ],
    metrics: [
      {
        value: '-75%',
        label: 'Consultas repetitivas',
        timeframe: 'Seguimiento en tiempo real visible para el cliente',
      },
      {
        value: '2 en 1',
        label: 'Local + Eventos',
        timeframe: 'Un solo sistema para despacho diario y barra móvil',
      },
    ],
    symptomIds: ['reservas-whatsapp', 'pos-desorden'],
    imageAlt: 'Diagrama arquitectónico de reservas, delivery en tiempo real y barra móvil CocoNova43',
    visualVariant: 'coconova',
  },
  {
    id: 'fiostyle',
    rank: 7,
    name: 'FioStyle.cl',
    shortName: 'FioStyle.cl',
    tagline:
      'Catálogo dinámico de moda femenina en Santiago con integración de Instagram en vivo y cierre de ventas directo por WhatsApp.',
    url: 'https://fiostyle.vercel.app/',
    category: 'reservas-comercio',
    categoryLabel: 'Reservas y E-commerce',
    industry: 'Moda y Social Commerce',
    featuredTier: 'catalog',
    entrepreneurPain:
      'Clientas preguntando precios y tallas por mensaje directo sin ver stock real, abandonando la compra antes de concretar por procesos largos o confusos.',
    softwareSolution:
      'Vitrina veloz y visual que conecta el contenido en vivo de Instagram con un catálogo dinámico y deriva el pedido ya armado directo al WhatsApp para cerrar en segundos.',
    diagnosticSummary:
      'En moda femenina la decisión de compra ocurre por impulso visual. Reducir los clics entre ver una prenda y confirmar por WhatsApp multiplica la conversión real.',
    keyFlows: [
      'Exploración instantánea de tops, blusas y vestidos con actualización dinámica de catálogo.',
      'Integración directa con vitrina de Instagram en vivo para capitalizar tráfico orgánico.',
      'Checkout conversacional pre-armado que envía talla y prenda exacta directo a WhatsApp.',
    ],
    metrics: [
      {
        value: '-60%',
        label: 'Fricción al comprar',
        timeframe: 'Pedido estructurado listo para cerrar en WhatsApp',
      },
      {
        value: '24/7',
        label: 'Catálogo siempre vivo',
        timeframe: 'Sincronizado con lanzamientos de Instagram',
      },
    ],
    symptomIds: ['reservas-whatsapp'],
    imageAlt: 'Composición editorial minimalista de catálogo dinámico y conversión a WhatsApp FioStyle.cl',
    visualVariant: 'fiostyle',
  },
];
