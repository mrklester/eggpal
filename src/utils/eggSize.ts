export const EGGS_PER_TRAY = 30;

/** Egg sizes in display order, with the color each one uses in charts. */
export const EGG_SIZES = [
  { key: 'small', label: 'Small', color: '#3182CE' },
  { key: 'medium', label: 'Medium', color: '#38A169' },
  { key: 'large', label: 'Large', color: '#DD6B20' },
  { key: 'xlarge', label: 'XLarge', color: '#805AD5' },
] as const;

export const getEggSizeLabel = (size: string) => EGG_SIZES.find(({ key }) => key === size)?.label ?? size;

const formatCount = (count: number, unit: string) => `${count.toLocaleString()} ${unit}${count === 1 ? '' : 's'}`;

/** For example "9 trays and 10 pieces". */
export const formatEggsLeft = (eggsLeft: number) => {
  // If negative (more sold or used than harvested), keep it simple and show as pieces.
  if (eggsLeft < EGGS_PER_TRAY) return formatCount(eggsLeft, 'piece');

  const trays = formatCount(Math.floor(eggsLeft / EGGS_PER_TRAY), 'tray');
  const pieces = eggsLeft % EGGS_PER_TRAY;
  return pieces === 0 ? trays : `${trays} and ${formatCount(pieces, 'piece')}`;
};
