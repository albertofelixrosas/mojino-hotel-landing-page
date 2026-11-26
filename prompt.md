# Diseño y desarrollo de landing page para Mojino

## 1. Contexto del proyecto

Desarrolla una landing page moderna, elegante y completamente responsive para **Mojino**, una marca comercial de pequeña escala ubicada en Álamos, Sonora, México.

Mojino es un establecimiento boutique instalado en una casona histórica que integra tres servicios principales:

- Hospedaje.
- Spa y bienestar.
- Alimentación y gastronomía.

Su propósito es satisfacer las necesidades de descanso, bienestar y alimentación de sus consumidores, ofreciendo una experiencia de hospitalidad cómoda, tranquila y cercana, donde puedan disfrutar de la cultura, la arquitectura y la gastronomía local.

La página debe transmitir exclusividad, tranquilidad, tradición, calidez y sofisticación, sin perder la cercanía característica de un establecimiento boutique.

## 2. Identidad de marca

### Concepto visual

La identidad de Mojino debe seguir una línea estética de:

**Boutique Colonial Contemporáneo.**

Combinar elementos visuales de la arquitectura colonial mexicana con un diseño web minimalista, elegante y actual.

Evitar diseños excesivamente modernos, tecnológicos, saturados o con apariencia de cadenas hoteleras comerciales.

La experiencia visual debe transmitir la sensación de estar entrando a una casona histórica cuidadosamente restaurada, donde cada espacio invita al descanso.

### Personalidad de marca

- Elegante, pero sin ser pretenciosa.
- Tradicional, pero contemporánea.
- Cálida y acogedora.
- Tranquila y sofisticada.
- Auténtica y cercana.
- Enfocada en el bienestar y la hospitalidad.

## 3. Paleta de colores

Utilizar como colores principales los siguientes:

| Color | HEX | Aplicación |
|---|---|---|
| Blanco perlado | #FCFBF2 | Fondos principales |
| Azul marino | #1E527B | Botones, encabezados y elementos de identidad |
| Arena | #D8C6A5 | Detalles decorativos |
| Dorado antiguo | #A68A64 | Acentos visuales |
| Marfil cálido | #E9E4D8 | Fondos secundarios |
| Azul profundo | #263746 | Textos y elementos de contraste |

### Reglas de aplicación

- Utilizar el blanco perlado como color predominante.
- Emplear el azul marino para generar contraste y reforzar la identidad.
- Utilizar arena y dorado antiguo únicamente como acentos.
- Evitar colores demasiado saturados.
- No abusar de degradados.
- Mantener una apariencia visual limpia y equilibrada.
- Comprobar el contraste y la legibilidad de todos los textos.

Definir los colores mediante variables CSS para facilitar su mantenimiento.

Ejemplo:

```css
:root {
  --color-primary: #1E527B;
  --color-background: #FCFBF2;
  --color-sand: #D8C6A5;
  --color-gold: #A68A64;
  --color-ivory: #E9E4D8;
  --color-deep-blue: #263746;
}
```

## 4. Tipografía

Utilizar una combinación tipográfica que transmita elegancia y sofisticación.

Propuesta:

- **Playfair Display:** encabezados, títulos y frases destacadas.
- **Lato:** párrafos, botones, navegación y contenido general.

Buscar una composición editorial, con títulos elegantes, espacios amplios y una jerarquía visual clara.

Evitar tipografías excesivamente ornamentadas o difíciles de leer.

## 5. Estructura de la landing page

Desarrollar una página de desplazamiento vertical (one-page), organizada en las siguientes secciones:

### 5.1. Navbar

Crear una barra de navegación elegante y minimalista.

Elementos:

- Logotipo o nombre de Mojino.
- Inicio.
- Nosotros.
- Servicios.
- Misión y visión.
- Contacto.

Características:

- Fondo blanco perlado.
- Navegación sencilla.
- Espaciado equilibrado.
- Diseño responsive.
- Menú desplegable en dispositivos móviles.
- Puede utilizar un efecto sticky al desplazarse.

### 5.2. Hero section

Debe ser la sección visualmente más importante de la página.

Utilizar una fotografía de alta calidad de una casona colonial, un patio histórico o un espacio boutique que represente la esencia de Álamos.

Texto principal:

**Un lugar para descansar, disfrutar y reconectar.**

Texto secundario:

"Descubre una experiencia de hospitalidad donde la historia, el bienestar y la gastronomía se encuentran. Vive la esencia de Álamos en un espacio creado para disfrutar cada momento."

Incluir un botón principal:

**Conoce Mojino**

Y un botón secundario:

**Descubre nuestros servicios**

El diseño debe ser elegante, con una imagen protagonista y textos legibles.

### 5.3. Sección Nosotros

Título:

**La esencia de Mojino**

Descripción:

"Mojino es un espacio donde la historia y la hospitalidad se unen para ofrecer una experiencia única. Desde nuestra casona histórica en Álamos, creamos un ambiente de tranquilidad y confort en el que cada detalle invita a disfrutar de la cultura, la arquitectura y las tradiciones de nuestra región."

Complementar con fotografías de interiores, patios, arquitectura y detalles decorativos.

### 5.4. Sección Servicios

Título:

**Experiencias para disfrutar**

Presentar los tres servicios principales mediante tarjetas visuales con fotografías.

**Hospedaje**

"Encuentra un espacio de descanso y comodidad en un entorno lleno de historia y encanto. Disfruta una estancia tranquila, acompañada de una atención cercana y personalizada."

**Spa y bienestar**

"Regálate un momento para desconectar de la rutina. Disfruta de experiencias enfocadas en la relajación, el cuidado personal y el bienestar."

**Gastronomía**

"Descubre el placer de disfrutar los sabores y experiencias gastronómicas en un ambiente acogedor, inspirado en la esencia de nuestra región."

Cada tarjeta debe contar con:
- Fotografía representativa.
- Nombre del servicio.
- Descripción breve.
- Botón o enlace para conocer más.

### 5.5. Sección Misión, Visión y Valores

Título:

**Lo que nos inspira**

Presentar esta sección de forma elegante, utilizando tarjetas, columnas o una composición editorial.

**Nuestra misión**

Brindar experiencias integrales de descanso, bienestar y hospitalidad, a través de servicios de hospedaje, spa y gastronomía que combinan la comodidad contemporánea con el encanto histórico y cultural de Álamos. Buscamos crear espacios donde cada huésped se sienta bienvenido, encuentre tranquilidad y disfrute de una atención cercana, auténtica y personalizada.

**Nuestra visión**

Consolidarnos como un referente de hospitalidad boutique en Álamos, Sonora, reconocido por ofrecer experiencias memorables que celebran la riqueza cultural, arquitectónica y gastronómica de la región. Aspiramos a preservar el encanto de nuestro entorno, promover el turismo local y convertir cada estancia en una oportunidad para reconectar con el bienestar, la tranquilidad y la esencia del lugar.

**Nuestros valores**

- Hospitalidad: atención cálida, amable y genuina.
- Autenticidad: respeto por la identidad y las tradiciones de Álamos.
- Bienestar: promover experiencias de descanso y equilibrio personal.
- Calidad: cuidar cada detalle de nuestros servicios.
- Cercanía: ofrecer un trato personalizado y crear vínculos significativos.
- Respeto por la historia: valorar y preservar el patrimonio arquitectónico y cultural de nuestro entorno.

### 5.6. Sección Ubicación

Título:

**Descubre el encanto de Álamos**

Texto:

"Visítanos en Álamos, Sonora, un destino lleno de historia, arquitectura y tradición. Déjate envolver por el encanto de sus calles y descubre una experiencia de hospitalidad que conecta con la esencia de nuestra región."

Incluir un espacio para un mapa de ubicación que posteriormente pueda configurarse con la dirección exacta del establecimiento.

### 5.7. Sección de contacto y llamada a la acción

Título:

**Tu próxima experiencia comienza aquí.**

Texto:

"Permítenos ser parte de tu próxima visita a Álamos. Estamos listos para recibirte y ofrecerte momentos de descanso, bienestar y hospitalidad."

Incluir botones para:

- Contactar por WhatsApp.
- Consultar información.
- Conocer nuestros servicios.

Los enlaces y datos de contacto deberán quedar preparados para configurarse posteriormente.

### 5.8. Footer

Incluir:

- Nombre o logotipo de Mojino.
- Breve descripción de la marca.
- Navegación rápida.
- Información de contacto.
- Ubicación: Álamos, Sonora, México.
- Redes sociales, si se proporcionan.
- Derechos reservados.

## 6. Dirección de arte y recursos visuales

La selección de fotografías es fundamental para transmitir la identidad de Mojino.

Priorizar imágenes de:

- Casonas históricas mexicanas.
- Patios coloniales con vegetación.
- Arquitectura de Álamos, Sonora.
- Habitaciones boutique con decoración cálida.
- Espacios de spa con iluminación tenue.
- Mesas gastronómicas elegantes.
- Detalles arquitectónicos, puertas, arcos y texturas naturales.

Evitar fotografías genéricas de hoteles de lujo que no correspondan con la identidad regional.

Las fotografías deben tener buena resolución, mantener una estética coherente y contar con proporciones adecuadas para cada sección.

## 7. Experiencia de usuario (UX/UI)

La landing page debe cumplir con las siguientes características:

- Diseño responsive para escritorio, tabletas y móviles.
- Navegación intuitiva.
- Jerarquía visual clara.
- Espacios en blanco generosos.
- Animaciones sutiles al desplazarse.
- Transiciones suaves entre secciones.
- Botones con estados hover.
- Imágenes optimizadas.
- Carga rápida.
- Accesibilidad y contraste adecuado.
- Diseño consistente en todos los componentes.

Evitar animaciones excesivas, efectos visuales innecesarios y elementos que distraigan del contenido.

## 8. Consideraciones técnicas

Antes de comenzar:

1. Analizar la estructura actual del proyecto.
2. Identificar el framework, las dependencias y las tecnologías existentes. (React con TypeScript, componentes gratuitos compatibles con React en caso de ser posible)
3. Reutilizar la arquitectura y las herramientas ya instaladas.
4. Evitar modificar configuraciones innecesariamente.
5. Mantener los componentes organizados y reutilizables.

Desarrollar componentes independientes para las principales secciones:

- Navbar.
- Hero.
- About.
- Services.
- MissionVisionValues.
- Location.
- Contact.
- Footer.

Centralizar los estilos y colores para facilitar futuras modificaciones.

No inventar direcciones, teléfonos, enlaces de redes sociales, fotografías del establecimiento ni funcionalidades de reservación que no hayan sido proporcionadas.

## 9. Resultado esperado

Construir una landing page que represente visualmente la esencia de Mojino como establecimiento boutique de hospitalidad en Álamos, Sonora.

El resultado debe sentirse como la página de una marca auténtica, elegante y establecida, no como una plantilla genérica.

La prioridad es conseguir una experiencia visual que combine:

**Historia + Hospitalidad + Bienestar + Gastronomía.**

La página debe despertar el interés de los visitantes, transmitir confianza y motivarlos a conocer Mojino y sus servicios.

Antes de finalizar, verificar la correcta visualización en dispositivos móviles y de escritorio, así como la coherencia de la identidad visual en todas las secciones.