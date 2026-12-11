const COSTO_ENVIO = 0;

const MEETING_POINTS = [
  'Plaza Misión',
  'Plaza Sendero',
  'Macroplaza',
  'Parque Revolución',
];

const CATALOG_ITEMS = {
  // Pan de Masa Madre - Tradicional
  'tradicional:individual': { title: 'Masa Madre Tradicional (Individual 200g)', unit_price: 35 },
  'tradicional:mediano': { title: 'Masa Madre Tradicional (Mediano 500g)', unit_price: 85 },
  'tradicional:familiar': { title: 'Masa Madre Tradicional (Familiar 800g)', unit_price: 130 },

  // Multigrano Integral
  'multigrano-integral:individual': { title: 'Multigrano Integral (Individual 200g)', unit_price: 60 },
  'multigrano-integral:mediano': { title: 'Multigrano Integral (Mediano 500g)', unit_price: 110 },
  'multigrano-integral:familiar': { title: 'Multigrano Integral (Familiar 800g)', unit_price: 160 },

  // Ajo y Mantequilla
  'ajo-mantequilla:individual': { title: 'Ajo y Mantequilla (Individual 200g)', unit_price: 65 },
  'ajo-mantequilla:mediano': { title: 'Ajo y Mantequilla (Mediano 500g)', unit_price: 120 },
  'ajo-mantequilla:familiar': { title: 'Ajo y Mantequilla (Familiar 800g)', unit_price: 175 },

  // Jalapeño y Cheddar
  'jalapeno-cheddar:individual': { title: 'Jalapeño y Cheddar (Individual 200g)', unit_price: 65 },
  'jalapeno-cheddar:mediano': { title: 'Jalapeño y Cheddar (Mediano 500g)', unit_price: 120 },
  'jalapeno-cheddar:familiar': { title: 'Jalapeño y Cheddar (Familiar 800g)', unit_price: 175 },

  // Plátano y Arándano
  'platano-arandano:individual': { title: 'Plátano y Arándano (Individual 200g)', unit_price: 65 },
  'platano-arandano:mediano': { title: 'Plátano y Arándano (Mediano 500g)', unit_price: 120 },
  'platano-arandano:familiar': { title: 'Plátano y Arándano (Familiar 800g)', unit_price: 175 },

  // Chispas de Chocolate
  'chispas-chocolate:individual': { title: 'Chispas de Chocolate (Individual 200g)', unit_price: 55 },
  'chispas-chocolate:mediano': { title: 'Chispas de Chocolate (Mediano 500g)', unit_price: 105 },
  'chispas-chocolate:familiar': { title: 'Chispas de Chocolate (Familiar 800g)', unit_price: 155 },

  // Bollería Artesanal - Buns
  'buns-arandanos:individual': { title: 'Buns de Arándanos (Individual 1 pieza)', unit_price: 50 },
  'buns-arandanos:paquete-4': { title: 'Buns de Arándanos (Paquete 4 piezas)', unit_price: 160 },

  'buns-chocolate:individual': { title: 'Buns de Chocolate (Individual 1 pieza)', unit_price: 50 },
  'buns-chocolate:paquete-4': { title: 'Buns de Chocolate (Paquete 4 piezas)', unit_price: 160 },

  'buns-queso:individual': { title: 'Buns de Queso (Individual 1 pieza)', unit_price: 50 },
  'buns-queso:paquete-4': { title: 'Buns de Queso (Paquete 4 piezas)', unit_price: 160 },

  'buns-canela:individual': { title: 'Buns de Canela (Individual 1 pieza)', unit_price: 50 },
  'buns-canela:paquete-4': { title: 'Buns de Canela (Paquete 4 piezas)', unit_price: 160 },

  // Pound Cake (Pieza entera)
  'pound-cake-entero:platano-chispas': { title: 'Pound Cake Pieza entera (Plátano con Chispas)', unit_price: 230 },
  'pound-cake-entero:naranja': { title: 'Pound Cake Pieza entera (Naranja)', unit_price: 230 },
  'pound-cake-entero:zanahoria': { title: 'Pound Cake Pieza entera (Zanahoria)', unit_price: 230 },

  // Babka (Pieza entera)
  'babka-entero:chocolate': { title: 'Babka Pieza entera (Chocolate)', unit_price: 200 },
  'babka-entero:fresa': { title: 'Babka Pieza entera (Fresa)', unit_price: 200 },
  'babka-entero:pie-de-manzana': { title: 'Babka Pieza entera (Pie de Manzana)', unit_price: 200 },
  'babka-entero:pieza-entera': { title: 'Babka (Pieza entera - 1 babka)', unit_price: 200 },
};

const PACK_HOGAZA_FLAVORS = [
  'Tradicional',
  'Multigrano Integral',
  'Ajo y Mantequilla',
  'Jalapeño y Cheddar',
  'Plátano y Arándano',
  'Chispas de Chocolate',
];

const MINI_HOGAZA_FLAVORS = [
  'Tradicional',
  'Chispas de Chocolate',
  'Plátano y Arándanos',
  'Cheddar y Jalapeño',
  'Ajo y Mantequilla',
];

const BUN_FLAVORS = ['Arándanos', 'Chocolate', 'Queso', 'Canela'];

const MINI_POUND_CAKE_FLAVORS = [
  'Plátano con Chispas',
  'Naranja',
  'Zanahoria',
];

function resolveSafeBaseUrl(req) {
  const candidates = [
    req.headers?.origin,
    process.env.APP_URL,
    req.headers?.host ? `https://${req.headers.host}` : null,
  ].filter(Boolean);

  for (const candidate of candidates) {
    try {
      const parsed = new URL(String(candidate));
      if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
        return `${parsed.protocol}//${parsed.host}`;
      }
    } catch {
      // Ignore malformed URL
    }
  }
  return 'http://localhost:3000';
}

function sanitizeText(value, maxLen = 200) {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

function resolveCatalogItem(item) {
  const productId = sanitizeText(item?.productId, 80);
  const variantId = sanitizeText(item?.variantId || 'unica', 80);

  if (productId === 'pack-degustacion') {
    const meta = item?.meta || {};
    const hogaza = PACK_HOGAZA_FLAVORS.includes(meta.hogaza)
      ? meta.hogaza
      : PACK_HOGAZA_FLAVORS[0];
    const bun = BUN_FLAVORS.includes(meta.bun) ? meta.bun : BUN_FLAVORS[0];
    const poundCake = MINI_POUND_CAKE_FLAVORS.includes(meta.poundCake)
      ? meta.poundCake
      : MINI_POUND_CAKE_FLAVORS[0];

    return {
      id: 'pack-degustacion',
      title: `Pack de Degustación (${hogaza} / Bun ${bun} / Mini ${poundCake})`,
      unit_price: 125,
    };
  }

  if (productId === 'caja-4-buns') {
    const meta = item?.meta || {};
    const rawFlavors = Array.isArray(meta.flavors) ? meta.flavors : [];
    const safeFlavors = rawFlavors
      .filter((f) => BUN_FLAVORS.includes(f))
      .slice(0, 4);

    const detail = safeFlavors.length === 4 ? safeFlavors.join(', ') : 'Selección mixta';

    return {
      id: 'caja-4-buns',
      title: `Caja de 4 Buns a tu gusto (${detail})`,
      unit_price: 160,
    };
  }

  if (productId === 'paquete-3-mini-hogazas') {
    const meta = item?.meta || {};
    const rawFlavors = Array.isArray(meta.flavors) ? meta.flavors : [];
    const safeFlavors = rawFlavors
      .filter((f) => MINI_HOGAZA_FLAVORS.includes(f))
      .slice(0, 3);

    const detail =
      safeFlavors.length === 3 ? safeFlavors.join(', ') : 'Selección mixta';

    return {
      id: 'paquete-3-mini-hogazas',
      title: `Paquete de 3 Mini Hogazas 200g (${detail})`,
      unit_price: 170,
    };
  }

  const key = `${productId}:${variantId}`;
  const catalogEntry = CATALOG_ITEMS[key];
  if (!catalogEntry) return null;

  return {
    id: key,
    title: catalogEntry.title,
    unit_price: catalogEntry.unit_price,
  };
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Método no permitido' });
  }

  const accessToken =
    process.env.MP_ACCESS_TOKEN || process.env.MERCADOPAGO_ACCESS_TOKEN;

  if (!accessToken) {
    return res.status(503).json({
      error:
        'El cobro en línea con Mercado Pago aún no está configurado en el servidor (falta MP_ACCESS_TOKEN).',
      code: 'MISSING_MP_TOKEN',
    });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
    const rawItems = Array.isArray(body.items) ? body.items : [];
    const customerInfo = body.customerInfo || body;

    if (rawItems.length === 0) {
      return res.status(400).json({ error: 'El carrito está vacío.' });
    }

    const customerName = sanitizeText(customerInfo.customerName, 120);
    const customerPhone = sanitizeText(customerInfo.customerPhone, 30);
    const deliveryDate = sanitizeText(customerInfo.deliveryDate, 80);
    const deliveryMethod =
      customerInfo.deliveryMethod === 'pickup' ? 'pickup' : 'delivery';
    const rawMeetingPoint = sanitizeText(
      customerInfo.meetingPoint || customerInfo.address,
      120
    );
    const meetingPoint = MEETING_POINTS.includes(rawMeetingPoint)
      ? rawMeetingPoint
      : '';
    const address = meetingPoint || sanitizeText(customerInfo.address, 250);
    const notes = sanitizeText(customerInfo.notes, 300);
    const remainingPaymentMethod = ['transferencia', 'terminal', 'efectivo'].includes(
      customerInfo.remainingPaymentMethod
    )
      ? customerInfo.remainingPaymentMethod
      : 'transferencia';
    const requiresInvoice = Boolean(customerInfo.requiresInvoice);

    if (!customerName) {
      return res.status(400).json({ error: 'El nombre completo es obligatorio.' });
    }
    if (!deliveryDate) {
      return res.status(400).json({ error: 'La fecha de entrega es obligatoria.' });
    }
    if (!meetingPoint && !address) {
      return res.status(400).json({
        error: 'El punto de entrega en Ensenada es obligatorio.',
      });
    }

    // Cálculo autoritativo del total y del anticipo del 50% en el servidor
    let subtotal = 0;
    const itemTitles = [];

    for (const item of rawItems) {
      const resolved = resolveCatalogItem(item);
      if (!resolved) {
        return res.status(400).json({
          error: `Producto inválido en el carrito: ${sanitizeText(item?.productId, 60)}`,
        });
      }

      const qty = Number.parseInt(item?.quantity, 10);
      if (!Number.isFinite(qty) || qty < 1 || qty > 50) {
        return res.status(400).json({ error: 'Cantidad de producto inválida.' });
      }

      subtotal += resolved.unit_price * qty;
      itemTitles.push(`${qty}x ${resolved.title}`);
    }

    const shippingCost = deliveryMethod === 'delivery' ? COSTO_ENVIO : 0;
    const authoritativeTotal = subtotal + shippingCost;
    const authoritativeDeposit = Math.round((authoritativeTotal / 2) * 100) / 100;
    const paymentMode = body.paymentMode === '100' ? '100' : '50';
    const authoritativeAmountToPay =
      paymentMode === '100' ? authoritativeTotal : authoritativeDeposit;

    if (body.depositAmount !== undefined) {
      const requestedDeposit = Number(body.depositAmount);
      if (
        !Number.isFinite(requestedDeposit) ||
        Math.abs(requestedDeposit - authoritativeAmountToPay) > 0.05
      ) {
        return res.status(400).json({
          error: 'El monto de pago no coincide con el catálogo vigente.',
        });
      }
    }

    const baseUrl = resolveSafeBaseUrl(req);
    const isLocalhost =
      baseUrl.includes('localhost') || baseUrl.includes('127.0.0.1');

    const preferencePayload = {
      items: [
        {
          id: paymentMode === '100' ? 'pago-total-100-migamia' : 'anticipo-50-migamia',
          title:
            paymentMode === '100'
              ? "Pago Total 100% - Pedido Miga'mía Bakehouse"
              : "Anticipo 50% - Pedido Miga'mía Bakehouse",
          description: itemTitles.join(' · ').slice(0, 250),
          quantity: 1,
          currency_id: 'MXN',
          unit_price: Number(authoritativeAmountToPay),
        },
      ],
      payer: {
        name: customerName,
      },
      back_urls: {
        success: `${baseUrl}/?payment_status=approved`,
        pending: `${baseUrl}/?payment_status=pending`,
        failure: `${baseUrl}/?payment_status=failure`,
      },
      ...(isLocalhost ? {} : { auto_return: 'approved' }),
      statement_descriptor: 'MIGAMIA BAKEHOUSE',
      metadata: {
        customer_name: customerName,
        customer_phone: customerPhone,
        delivery_date: deliveryDate,
        delivery_method: deliveryMethod,
        meeting_point: meetingPoint || address,
        address,
        notes,
        remaining_payment_method: remainingPaymentMethod,
        payment_mode: paymentMode,
        requires_invoice: requiresInvoice,
        total_amount: authoritativeTotal,
        deposit_amount: authoritativeDeposit,
        amount_paid: authoritativeAmountToPay,
      },
    };

    const mpResponse = await fetch(
      'https://api.mercadopago.com/checkout/preferences',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify(preferencePayload),
      }
    );

    const mpData = await mpResponse.json();

    if (!mpResponse.ok || !mpData?.init_point) {
      return res.status(mpResponse.status || 502).json({
        error:
          mpData?.message ||
          'No se pudo generar el enlace de pago en Mercado Pago.',
      });
    }

    return res.status(200).json({
      id: mpData.id,
      init_point: mpData.init_point,
      sandbox_init_point: mpData.sandbox_init_point,
    });
  } catch (err) {
    console.error('Error creating Mercado Pago preference:', err);
    return res.status(500).json({
      error: 'Error interno al procesar la solicitud de pago.',
    });
  }
}
