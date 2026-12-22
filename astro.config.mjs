import { defineConfig, envField } from 'astro/config';
import node from '@astrojs/node';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';
import icon from 'astro-icon';
import path from 'path';

/** Turns off the on-demand image endpoint in production builds; `astro dev` still needs it. */
const disableImageEndpoint = {
    name: 'disable-image-endpoint',
    hooks: {
        'astro:config:setup': ({ command, updateConfig }) => {
            if (command === 'build') {
                updateConfig({ image: { endpoint: { entrypoint: './src/imageEndpoint.ts' } } });
            }
        }
    }
};

// https://astro.build/config
export default defineConfig({
    adapter: node({
        mode: 'standalone'
    }),
    integrations: [sitemap(), icon(), mdx(), disableImageEndpoint],
    security: {
        // Hosts the server trusts. Form submissions to any other host are rejected with 403.
        allowedDomains: [
            { hostname: 'jswebforge.de' },
            { hostname: 'www.jswebforge.de' },
            { hostname: 'localhost' }
        ]
    },
    vite: {
        plugins: [tailwindcss()],
        build: {
            // Keeps vendor prefixes such as -webkit-backdrop-filter, which Safari < 18 needs.
            // Firefox must be >= 121: for browsers without :has(), the minifier rewrites the
            // daisyUI selectors so that the built-in dark theme overrides the custom one.
            cssTarget: ['chrome111', 'edge111', 'firefox121', 'safari16.4', 'ios16.4']
        },
        resolve: {
            alias: {
                '@styles': path.resolve('./src/styles/components'),
                '@components': path.resolve('./src/components'),
                '@layouts': path.resolve('./src/layouts'),
                '@assets': path.resolve('./src/assets'),
                '@scripts': path.resolve('./src/scripts/components')
            }
        }
    },
    compressHTML: true,
    output: 'server',
    env: {
        schema: {
            SMTP_HOST: envField.string({ context: 'server', access: 'secret' }),
            SMTP_PORT: envField.number({ context: 'server', access: 'secret', default: 587 }),
            SMTP_SECURE: envField.boolean({ context: 'server', access: 'secret', default: false }),
            SMTP_USER: envField.string({ context: 'server', access: 'secret' }),
            SMTP_PASS: envField.string({ context: 'server', access: 'secret' }),
            FROM_EMAIL: envField.string({ context: 'server', access: 'secret' }),
            CONTACT_TO_EMAIL: envField.string({ context: 'server', access: 'secret' }),
            DEV: envField.boolean({ context: 'client', access: 'public', default: false }),
            PUBLIC_SWETRIX_PID: envField.string({ context: 'client', access: 'public' }),
        },
    },
    build: {
        assets: '__assets'
    },
    site: 'https://jswebforge.de',
});