import { DirectoryEntity } from '../types';

/**
 * Format a list of entities into clean WhatsApp markdown text
 */
export function formatWhatsAppList(entities: DirectoryEntity[]): string {
  const header = `*NAKSHA • HYDERABAD CREATIVE & NIGHTLIFE RADAR*\n_Curated Directory (${entities.length} Verified Outposts)_\n\n`;

  const body = entities.map((item, idx) => {
    const leader = item.leadership[0];
    const leaderStr = leader ? `${leader.name} (${leader.role})` : 'Public Channel Only';
    const contactPhone = item.channels.phone || 'Direct in-person / web';
    const contactEmail = item.channels.email || 'N/A';
    const instagram = item.channels.instagram || 'N/A';

    return `${idx + 1}. *${item.name}* [${item.category}]
📍 *Area:* ${item.area}, ${item.city}
👤 *Leadership:* ${leaderStr}
📞 *Phone:* ${contactPhone}
✉️ *Email:* ${contactEmail}
📸 *Instagram:* ${instagram}
🏷️ *Tags:* ${item.tags.join(', ')}
`;
  }).join('\n');

  const footer = `\n---\nAccess live map & verified contacts: https://yprnv7.github.io/hyderabad-creative-map/\nGenerated: ${new Date().toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' })}`;

  return header + body + footer;
}

/**
 * Trigger client-side JSON download of filtered dataset
 */
export function exportJSON(entities: DirectoryEntity[], filename = 'naksha_hyderabad_directory.json'): void {
  const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(entities, null, 2));
  const link = document.createElement('a');
  link.setAttribute('href', dataStr);
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  link.remove();
}

/**
 * Trigger client-side CSV download formatted for Sheets / CRM
 */
export function exportCSV(entities: DirectoryEntity[], filename = 'naksha_hyderabad_crm_export.csv'): void {
  const headers = [
    'Name',
    'Vertical',
    'Category',
    'Area',
    'City',
    'Address',
    'Access Type',
    'Primary Leadership Name',
    'Primary Leadership Role',
    'Primary Leadership Email',
    'Phone',
    'Email',
    'Website',
    'Instagram',
    'Tags',
    'Verification Status',
    'Latitude',
    'Longitude'
  ];

  const escapeCsv = (val: string | undefined | null) => {
    if (val === undefined || val === null) return '""';
    const str = String(val).replace(/"/g, '""');
    return `"${str}"`;
  };

  const rows = entities.map((item) => {
    const leader = item.leadership[0];
    return [
      escapeCsv(item.name),
      escapeCsv(item.vertical),
      escapeCsv(item.category),
      escapeCsv(item.area),
      escapeCsv(item.city),
      escapeCsv(item.address),
      escapeCsv(item.accessType),
      escapeCsv(leader?.name || ''),
      escapeCsv(leader?.role || ''),
      escapeCsv(leader?.email || ''),
      escapeCsv(item.channels.phone || ''),
      escapeCsv(item.channels.email || ''),
      escapeCsv(item.channels.website || ''),
      escapeCsv(item.channels.instagram || ''),
      escapeCsv(item.tags.join('; ')),
      escapeCsv(item.verificationStatus),
      escapeCsv(String(item.lat)),
      escapeCsv(String(item.lng)),
    ].join(',');
  });

  const csvContent = 'data:text/csv;charset=utf-8,' + encodeURIComponent([headers.join(','), ...rows].join('\n'));
  const link = document.createElement('a');
  link.setAttribute('href', csvContent);
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  link.remove();
}
