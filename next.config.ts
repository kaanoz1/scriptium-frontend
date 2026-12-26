import createNextIntlPlugin from 'next-intl/plugin';
import {NextConfig} from "next";
const withNextIntl = createNextIntlPlugin('./src/i18n.ts');

const nextConfig: NextConfig = {
    output: "standalone",
    agentRules: false,
    experimental: {
        agentUpgrade: false,
    },
};

export default withNextIntl(nextConfig);