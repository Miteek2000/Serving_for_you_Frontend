export type LegalSection = { title: string; paragraphs: string[] };

export const LEGAL_UPDATED = "30 de noviembre de 2026";

export const TERMS: LegalSection[] = [
  {
    title: "1. Qué es Serving for You",
    paragraphs: [
      "Serving for You es una plataforma que pone en contacto a distribuidores de repostería con cafeterías para que gestionen pedidos de mayoreo, lotes, cobranza y entregas.",
      "La plataforma facilita el registro y el seguimiento de las operaciones. La compraventa se celebra entre la cafetería y el distribuidor.",
    ],
  },
  {
    title: "2. Cuentas y tipos de membresía",
    paragraphs: [
      "Puedes registrarte como cafetería o como distribuidor. Cada tipo de cuenta solo accede a las pantallas de su rol.",
      "Te comprometes a dar datos verdaderos y actualizados, a mantener en secreto tu contraseña y a avisarnos si sospechas de un uso no autorizado. Eres responsable de lo que ocurra desde tu cuenta.",
      "Por seguridad, la sesión caduca a los 60 minutos y deberás iniciar sesión de nuevo.",
    ],
  },
  {
    title: "3. Pedidos, anticipo y liquidación",
    paragraphs: [
      "Al confirmar un pedido, la cafetería acepta pagar un anticipo, cuyo porcentaje define cada distribuidor, y el saldo restante contra la entrega.",
      "El anticipo se paga por transferencia (SPEI) a la cuenta que el distribuidor registra en la plataforma. La cafetería sube el comprobante y el distribuidor lo valida o lo rechaza indicando el motivo.",
      "La liquidación del saldo se registra en efectivo o por transferencia. Una transferencia requiere comprobante. Entregar un pedido no lo liquida: el cobro se registra por separado en Cobranza.",
    ],
  },
  {
    title: "4. Cancelaciones y reembolsos",
    paragraphs: [
      "La cafetería puede cancelar un pedido mientras no haya salido a ruta y el distribuidor puede cancelarlo indicando un motivo.",
      "Si se cancela un pedido con anticipo confirmado, la plataforma lo marca con reembolso pendiente y el distribuidor registra el reembolso con su comprobante.",
    ],
  },
  {
    title: "5. Productos, lotes e inocuidad",
    paragraphs: [
      "Cada distribuidor es responsable de la descripción, el precio, la calidad, las existencias y las fechas de caducidad de los productos y lotes que publica.",
      "Los distribuidores deben cumplir la normativa de inocuidad alimentaria y mantener la cadena de frío que requiera cada producto. Las cafeterías deben revisar el pedido al recibirlo.",
    ],
  },
  {
    title: "6. Contenido que subes",
    paragraphs: [
      "Las fotos de productos y de perfil (JPG, PNG o WebP, de hasta 5 MB) y los comprobantes de pago (imagen o PDF) deben ser tuyos o contar con autorización para usarlos, y no deben contener contenido ilegal u ofensivo.",
      "Los comprobantes se guardan de forma privada y solo se muestran, mediante un enlace temporal, a las partes del pedido.",
    ],
  },
  {
    title: "7. Uso permitido",
    paragraphs: [
      "No puedes usar la plataforma para fraude, suplantar a otra persona, subir comprobantes falsos, intentar acceder a cuentas ajenas, interferir con el servicio o extraer datos de forma automatizada.",
      "Podemos suspender o cancelar cuentas que incumplan estos términos.",
    ],
  },
  {
    title: "8. Responsabilidad",
    paragraphs: [
      "Hacemos lo posible por mantener el servicio disponible, pero no garantizamos que funcione sin interrupciones ni errores.",
      "Serving for You no es responsable de los incumplimientos entre cafeterías y distribuidores, ni de la calidad, entrega o pago de los pedidos, más allá de lo que corresponda por ley.",
    ],
  },
  {
    title: "9. Propiedad intelectual",
    paragraphs: [
      "El diseño, el código y la marca de la plataforma son de sus titulares. Tú conservas los derechos sobre el contenido que subes y nos autorizas a mostrarlo dentro de la plataforma para prestar el servicio.",
    ],
  },
  {
    title: "10. Cambios y ley aplicable",
    paragraphs: [
      "Podemos actualizar estos términos. Publicaremos la versión vigente en el registro y, cuando el cambio sea importante, te avisaremos dentro de la plataforma.",
      "Estos términos se rigen por las leyes de los Estados Unidos Mexicanos. Para cualquier controversia, las partes se someten a los tribunales competentes de México.",
    ],
  },
];

export const PRIVACY: LegalSection[] = [
  {
    title: "1. Responsable",
    paragraphs: [
      "El responsable del tratamiento de tus datos personales es Serving for You, un trabajo escolar sin fines comerciales. Razón social y domicilio: no aplica, por tratarse de un proyecto escolar. Correo de contacto para tus derechos: 243748@ids.upchiapas.edu.mx.",
    ],
  },
  {
    title: "2. Datos que recabamos",
    paragraphs: [
      "Identificación y contacto: nombre del negocio, nombre del responsable, correo electrónico, teléfono y dirección de entrega o del local.",
      "Cuenta: contraseña, tipo de membresía y foto de perfil.",
      "Financieros y patrimoniales: en distribuidores, banco, titular y CLABE interbancaria; en todos los pedidos, montos, anticipos, saldos, método de pago y comprobantes de pago o reembolso.",
      "Transaccionales: pedidos, productos, lotes y fechas de caducidad.",
      "Técnicos: cookies de sesión necesarias para mantener tu acceso. No recabamos datos personales sensibles.",
    ],
  },
  {
    title: "3. Para qué los usamos",
    paragraphs: [
      "Finalidades necesarias: crear y administrar tu cuenta, autenticarte, gestionar pedidos, anticipos, liquidaciones, reembolsos y entregas, mostrar a la otra parte del pedido los datos que necesita para cumplirlo, y mantener la seguridad de la plataforma.",
      "No usamos tus datos para publicidad ni para finalidades distintas a las anteriores.",
    ],
  },
  {
    title: "4. Consentimiento para datos financieros",
    paragraphs: [
      "Los datos financieros y patrimoniales requieren consentimiento expreso. Al marcar la casilla de aceptación del registro, consientes de forma expresa que tratemos tus datos financieros para las finalidades descritas.",
      "Si eres distribuidor, entiendes que tu banco, titular y CLABE se mostrarán a las cafeterías con las que tengas un pedido para que puedan pagarte.",
    ],
  },
  {
    title: "5. Con quién los compartimos",
    paragraphs: [
      "Con la cafetería o el distribuidor del mismo pedido, solo los datos necesarios para cumplirlo: nombre del negocio, teléfono, dirección de entrega, datos de cobro y comprobantes.",
      "Con proveedores que nos prestan servicios de infraestructura y almacenamiento de archivos, que solo los tratan por cuenta nuestra. No vendemos tus datos.",
    ],
  },
  {
    title: "6. Tus derechos",
    paragraphs: [
      "Puedes acceder a tus datos, rectificarlos, cancelarlos u oponerte a su tratamiento (derechos ARCO), así como revocar tu consentimiento. El ejercicio es gratuito.",
      "Envía tu solicitud al correo de contacto indicado en este aviso, con tu nombre, cuenta y el derecho que deseas ejercer.",
      "Si consideras que se vulneraron tus derechos, puedes acudir a la Secretaría Anticorrupción y Buen Gobierno, autoridad en materia de protección de datos personales en posesión de particulares.",
    ],
  },
  {
    title: "7. Cookies",
    paragraphs: [
      "Usamos únicamente cookies de sesión, necesarias para que puedas iniciar sesión y navegar según tu rol. No usamos cookies de publicidad.",
    ],
  },
  {
    title: "8. Cambios al aviso",
    paragraphs: [
      "Si cambiamos este aviso, publicaremos la nueva versión en el registro y dentro de la plataforma, y te avisaremos cuando el cambio afecte las finalidades del tratamiento.",
    ],
  },
];
