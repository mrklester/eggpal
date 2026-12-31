import { SegmentGroup } from '@chakra-ui/react';

const RANGES = [
  { value: '6', label: '6 months' },
  { value: '12', label: '12 months' },
];

type MonthRangeSelectProps = {
  /** Number of months, 6 or 12. */
  value: number;
  onChange: (months: number) => void;
};

const MonthRangeSelect = ({ value, onChange }: MonthRangeSelectProps) => (
  <SegmentGroup.Root
    value={String(value)}
    onValueChange={(details) => onChange(Number(details.value ?? 6))}
    aria-label="Months to show"
    alignSelf={{ base: 'start', md: 'end' }}
  >
    <SegmentGroup.Indicator />
    <SegmentGroup.Items items={RANGES} />
  </SegmentGroup.Root>
);

export default MonthRangeSelect;
