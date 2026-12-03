function sanitizeText(value, maxLength = 200) {
  if (typeof value !== 'string') return '';
  return value.replace(/[\r\n\t]+/g, ' ').trim().slice(0, maxLength);
}

function escapeTelegramMarkdown(value) {
  return String(value).replace(/([_*`\[])/g, '\\$1');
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

  const botToken = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const chatId = process.env.TELEGRAM_CHAT_ID?.trim();

  if (!botToken || !chatId) {
    return res.status(500).json({
      success: false,
      error:
        'TELEGRAM_BOT_TOKEN o TELEGRAM_CHAT_ID no están configuradas en el servidor.',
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
              const name = escapeTelegramMarkdown(
                sanitizeText(item?.name, 100) || 'Producto'
              );
              const variant = escapeTelegramMarkdown(
                sanitizeText(item?.variantLabel, 100)
              );
              const unitPrice = Number(item?.unitPrice);
              const lineTotal = Number.isFinite(unitPrice)
                ? formatMoney(unitPrice * qty)
                : '';
              const variantPart = variant ? ` (${variant})` : '';
              const pricePart = lineTotal ? ` — ${lineTotal}` : '';
              return `• ${qty}x ${name}${variantPart}${pricePart}`;
            })
            .join('\n')
        : '• Pedido sin detalle de artículos';

    const deliverySummary = deliveryDate.includes('6:00')
      ? deliveryDate
      : `${deliveryDate} a las 6:00 PM`;

    const messageLines = [
      "🥖 *NUEVO PEDIDO PAGADO (50%) - MIGA'MÍA BAKEHOUSE*",
      '',
      `*Folio:* #${escapeTelegramMarkdown(folio)}`,
      `*Cliente:* ${escapeTelegramMarkdown(customerName)}`,
      `*Teléfono:* ${escapeTelegramMarkdown(
        customerPhone || 'No proporcionado'
      )}`,
      `*Entrega:* ${escapeTelegramMarkdown(deliverySummary)}`,
      `*Punto:* ${escapeTelegramMarkdown(meetingPoint || 'Plaza Misión')}`,
      `*Presentación del pan:* ${escapeTelegramMarkdown(breadPresentation)}`,
      '',
      '*Detalle del pedido:*',
      itemLines,
      '',
      `*Total:* ${total}`,
      `*Anticipo Pagado (50%):* ${depositPaid}`,
      `*SALDO PENDIENTE AL ENTREGAR (50%):* ${balanceDue} (${escapeTelegramMarkdown(
        balanceMethod
      )})`,
    ];

    const message = messageLines.join('\n');

    const telegramResponse = await fetch(
      `https://api.telegram.org/bot${botToken}/sendMessage`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          chat_id: chatId,
          text: message,
          parse_mode: 'Markdown',
        }),
      }
    );

    const telegramData = await telegramResponse.json().catch(() => ({}));

    if (!telegramResponse.ok || !telegramData?.ok) {
      return res.status(502).json({
        success: false,
        error:
          telegramData?.description ||
          'Telegram no pudo entregar la notificación del pedido.',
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
