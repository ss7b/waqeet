import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');
  const verificationCode = env.VITE_GOOGLE_SITE_VERIFICATION?.trim();

  return {
    plugins: [
      react(),
      {
        name: 'google-site-verification-meta',
        transformIndexHtml(html) {
          if (!verificationCode) return html;

          const escapedCode = verificationCode.replace(/[&"<>]/g, (character) => {
            const entities: Record<string, string> = {
              '&': '&amp;',
              '"': '&quot;',
              '<': '&lt;',
              '>': '&gt;',
            };
            return entities[character];
          });

          return html.replace(
            '</head>',
            `    <meta name="google-site-verification" content="${escapedCode}" />\n  </head>`,
          );
        },
      },
    ],
  };
});
