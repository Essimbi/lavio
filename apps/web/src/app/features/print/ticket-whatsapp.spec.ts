import type { TicketData } from '@lavio/shared';
import { ticketWhatsappMessage, ticketWhatsappUrl } from './ticket-whatsapp';

const ticket: TicketData = {
  tenant: {
    name: 'Pressing Démo',
    phone: '237690000000',
    address: 'Rue 1',
    city: 'Douala',
    logoUrl: null,
    footer: 'Merci de votre confiance',
  },
  ticketNumber: '000124',
  numberInWords: 'cent vingt-quatre',
  qrPayload: 'LAVIO|pressing-demo|124',
  receivedAt: '2026-10-12T13:05:00Z',
  dueDate: '2026-10-15',
  customer: { name: 'Awa Ngono', phone: '690112233' },
  lines: [{ quantity: 2, itemType: 'Chemise', service: 'Lavage', totalXaf: 2000 }],
  subtotalXaf: 2000,
  expressSurchargeXaf: 0,
  discountXaf: 500,
  totalXaf: 1500,
  paidXaf: 1000,
  balanceXaf: 500,
};

describe('ticket WhatsApp', () => {
  it('reprend le contenu du ticket', () => {
    // Montants avec espaces insécables (docs/08) : comparés ici avec des espaces simples.
    const m = ticketWhatsappMessage(ticket).replace(/\u00a0/g, ' ');
    expect(m).toContain('Bonjour Awa Ngono,');
    expect(m).toContain('*Ticket n° 000124*');
    expect(m).toContain('Déposé le 12/10/2026 14:05');
    expect(m).toContain('• 2 × Chemise (Lavage) : 2 000 FCFA');
    expect(m).toContain('Remise : − 500 FCFA');
    expect(m).not.toContain('Express');
    expect(m).toContain('*Reste à payer : 500 FCFA*');
    expect(m).toContain('*Retrait prévu le 15/10/2026*');
    expect(m).toContain('Rue 1 · Douala · +237 690 00 00 00');
    expect(m).toContain('Merci de votre confiance');
  });

  it('cible le numéro du client avec le message encodé', () => {
    const url = ticketWhatsappUrl(ticket);
    expect(url.startsWith('https://wa.me/237690112233?text=')).toBe(true);
    expect(decodeURIComponent(url.split('text=')[1] ?? '')).toBe(ticketWhatsappMessage(ticket));
  });
});
