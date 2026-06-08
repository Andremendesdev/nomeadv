import type { Metadata } from 'next';
import './globals.css';
import { SITE } from '@/lib/constants';

export const metadata: Metadata = {
  title: `${SITE.name} | Advocacia de Excelência e Resultado`,
  description:
    `${SITE.fullName} — Advocacia de excelência com mais de 25 anos de experiência em direito civil, criminal, trabalhista e empresarial. Agende sua consulta.`,
  keywords:
    `advogado, advocacia, direito civil, direito criminal, direito trabalhista, direito empresarial, ${SITE.name}, sociedade de advogados, São Paulo`,
  authors: [{ name: SITE.fullName }],
  robots: 'index, follow',
  openGraph: {
    title: `${SITE.name} | Advocacia de Excelência`,
    description:
      'Escritório de advocacia premium com expertise em múltiplas áreas do direito. Resultado, ética e comprometimento.',
    type: 'website',
    locale: 'pt_BR',
    siteName: SITE.fullName,
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE.name} | Advocacia de Excelência`,
    description: 'Escritório de advocacia premium com expertise em múltiplas áreas do direito.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preload" href="/fundo.jpg" as="image" />
      </head>
      <body>
        <a className="skip-link" href="#main">
          Ir para o conteúdo principal
        </a>
        <div className="grain-overlay" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
