import { createSystem, defaultConfig, defineConfig } from '@chakra-ui/react';

/** EggPal look: neutral surfaces with a single egg-yolk accent (`brand`). */
const config = defineConfig({
  globalCss: {
    html: { colorPalette: 'brand' },
    body: { bg: 'canvas' },
  },
  theme: {
    tokens: {
      colors: {
        brand: {
          50: { value: '#FFF9E6' },
          100: { value: '#FFF0C2' },
          200: { value: '#FFE28A' },
          300: { value: '#FFD04D' },
          400: { value: '#F9BC1F' },
          500: { value: '#E0A106' },
          600: { value: '#B47C04' },
          700: { value: '#855A08' },
          800: { value: '#66450C' },
          900: { value: '#3D2A0A' },
          950: { value: '#241804' },
        },
      },
    },
    semanticTokens: {
      colors: {
        canvas: { value: { _light: '{colors.gray.50}', _dark: '{colors.black}' } },
        brand: {
          solid: { value: '{colors.brand.400}' },
          contrast: { value: '{colors.black}' },
          fg: { value: { _light: '{colors.brand.700}', _dark: '{colors.brand.300}' } },
          subtle: { value: { _light: '{colors.brand.100}', _dark: '{colors.brand.950}' } },
          muted: { value: { _light: '{colors.brand.200}', _dark: '{colors.brand.900}' } },
          emphasized: { value: { _light: '{colors.brand.300}', _dark: '{colors.brand.800}' } },
          focusRing: { value: '{colors.brand.500}' },
          border: { value: { _light: '{colors.brand.500}', _dark: '{colors.brand.400}' } },
        },
      },
    },
  },
});

export const system = createSystem(defaultConfig, config);
