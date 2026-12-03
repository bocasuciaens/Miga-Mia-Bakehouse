const BUSINESS_WHATSAPP_PHONE = '525631729319';

function sanitizeText(value, maxLength = 200) {
  if (typeof value !== 'string') return '';
  return value.replace(/[\r\n\t]+/g, ' ').trim().slice(0, maxLength);
}

function formatMoney(value) {
  const num = Number(value);
  if (!Number.isFinite(num)) return '$0.00 MXN';
  return `$${num.toFixed(2)} MXN`;
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ success: false, error: 'Method Not Allowed' });
  }

  const apiKey = process.env.CALLMEBOT_API_KEY;
  if (!apiKey) {
    return res.status(500).json({
      success: false,
      error: 'CALLMEBOT_API_KEY no está configurada en el servidor.',
    });
  }

  try {
    const body =
      typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};

    const folio = sanitizeText(String(body.folio || ''), 60);
    const customerName = sanitizeText(body.customerName, 120);
    const customerPhone = sanitizeText(body.customerPhone, 40);
    const deliveryDate = sanitizeText(body.deliveryDate, 80);
    const meetingPoint = sanitizeText(body.meetingPoint, 120);
    const breadPresentation =
      sanitizeText(body.breadPresentation, 30) || 'Entero';
    const balanceMethod = sanitizeText(body.balanceMethod, 120);
    const total = formatMoney(body.total);
    const depositPaid = formatMoney(body.depositPaid);
    const balanceDue = formatMoney(body.balanceDue);

    if (!folio || !customerName) {
      return res.status(400).json({
        success: false,
        error: 'Faltan datos obligatorios de la comanda (folio o cliente).',
      });
    }

    const rawItems = Array.isArray(body.items) ? body.items : [];
    const itemLines =
      rawItems.length > 0
        ? rawItems
            .slice(0, 50)
            .map((item) => {
              const qty = Number.parseInt(item?.quantity, 10) || 1;
              const name = sanitizeText(item?.name, 100) || 'Producto';
              const variant = sanitizeText(item?.variantLabel, 100);
              const unitPrice = Number(item?.unitPrice);
              const lineTotal = Number.isFinite(unitPrice)
                ? formatMoney(unitPrice * qty)
                : '';
              const variantPart = variant ? ` (${variant})` : '';
              const pricePart = lineTotal ? ` - ${lineTotal}` : '';
              return `- ${qty}x ${name}${variantPart}${pricePart}`;
            })
            .join('\n')
        : '- Pedido sin detalle de artículos';

    const messageLines = [
      "✅ NUEVA COMANDA PAGADA - MIGA'MÍA BAKEHOUSE",
      `Folio: #${folio}`,
      `Cliente: ${customerName}`,
      `Teléfono: ${customerPhone || 'No proporcionado'}`,
      `Entrega: ${deliveryDate}`,
      `Punto: ${meetingPoint}`,
      `Presentación pan: ${breadPresentation}`,
      '',
      'Pedido:',
      itemLines,
      '',
      `Total: ${total}`,
      `Anticipo pagado (50%): ${depositPaid}`,
      `SALDO PENDIENTE (50%): ${balanceDue}`,
      `Forma de pago restante: ${balanceMethod}`,
    ];

    const message = messageLines.join('\n');
    const url = `https://api.callmebot.com/whatsapp.php?phone=${BUSINESS_WHATSAPP_PHONE}&text=${encodeURIComponent(
      message
    )}&apikey=${encodeURIComponent(apiKey.trim())}`;

    const callmebotRes = await fetch(url, { method: 'GET' });
    if (!callmebotRes.ok) {
      const responseText = await callmebotRes.text().catch(() => '');
      return res.status(502).json({
        success: false,
        error:
          responseText ||
          'CallMeBot no pudo entregar la notificación de WhatsApp.',
      });
    }

    return res.status(200).json({ success: true });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error:
        error instanceof Error
          ? error.message
          : 'Error interno al enviar la notificación del pedido.',
    });
  }
}
