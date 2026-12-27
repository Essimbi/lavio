import { type TicketData, whatsappUrl } from '@lavio/shared';
import { formatDate, formatDateTime, formatPhone, formatXaf } from '../../shared/format/format';

/**
 * Ticket de dépôt au format texte pour WhatsApp (mise en forme WhatsApp : `*gras*`).
 * Même contenu que le ticket thermique (docs/09), sans QR code.
 */
export function ticketWhatsappMessage(t: TicketData): string {
  const lines: string[] = [
    `Bonjour ${t.customer.name},`,
    `voici votre ticket de dépôt chez *${t.tenant.name}*.`,
    '',
    `*Ticket n° ${t.ticketNumber}*`,
    `Déposé le ${formatDateTime(t.receivedAt)}`,
    '',
    ...t.lines.map(
      (l) => `• ${l.quantity} × ${l.itemType} (${l.service}) : ${formatXaf(l.totalXaf)}`,
    ),
    '',
  ];
  if (t.expressSurchargeXaf || t.discountXaf)
    lines.push(`Sous-total : ${formatXaf(t.subtotalXaf)}`);
  if (t.expressSurchargeXaf) lines.push(`Express : ${formatXaf(t.expressSurchargeXaf)}`);
  if (t.discountXaf) lines.push(`Remise : − ${formatXaf(t.discountXaf)}`);
  lines.push(
    `*Total : ${formatXaf(t.totalXaf)}*`,
    `Acompte : ${formatXaf(t.paidXaf)}`,
    `*Reste à payer : ${formatXaf(t.balanceXaf)}*`,
    '',
    `*Retrait prévu le ${formatDate(t.dueDate)}*`,
    `Présentez ce message (n° ${t.ticketNumber}) au retrait.`,
  );
  const contact = [t.tenant.address, t.tenant.city, t.tenant.phone && formatPhone(t.tenant.phone)]
    .filter(Boolean)
    .join(' · ');
  if (contact || t.tenant.footer) lines.push('');
  if (contact) lines.push(contact);
  if (t.tenant.footer) lines.push(t.tenant.footer);
  return lines.join('\n');
}

/** Lien `wa.me` vers le numéro du client, message prérempli (l'envoi reste fait par la caissière). */
export function ticketWhatsappUrl(t: TicketData): string {
  return whatsappUrl(t.customer.phone, ticketWhatsappMessage(t));
}
