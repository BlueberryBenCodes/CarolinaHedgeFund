import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      colors: {
        carolina: '#4B9CD3',
        navy: '#102A43',
        slate: '#334E68',
        mist: '#F5F7FA'
      },
      boxShadow: {
        panel: '0 10px 30px rgba(16, 42, 67, 0.08)'
      }
    }
  },
  plugins: []
};

export default config;
