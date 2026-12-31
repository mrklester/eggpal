export const EGGS_PER_TRAY = 30;

/** Egg sizes in display order, with the color each one uses in charts. */
export const EGG_SIZES = [
  { key: 'small', label: 'Small', color: '#3182CE' },
  { key: 'medium', label: 'Medium', color: '#38A169' },
  { key: 'large', label: 'Large', color: '#DD6B20' },
  { key: 'xlarge', label: 'XLarge', color: '#805AD5' },
] as const;

export const getEggSizeLabel = (size: string) => EGG_SIZES.find(({ key }) => key === size)?.label ?? size;
