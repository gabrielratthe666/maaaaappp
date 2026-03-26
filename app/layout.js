export const metadata = {
  title: 'SASQ-WASH CRM',
  description: 'CRM carte clients SASQ-WASH',
};

import './globals.css';

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
