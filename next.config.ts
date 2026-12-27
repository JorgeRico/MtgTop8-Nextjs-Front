
import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin();

const config: NextConfig = {
  devIndicators: false,
  turbopack: {
    root: process.cwd(),
  },
};

export default withNextIntl(config);