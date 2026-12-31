import { Box, NativeSelect, Text } from '@chakra-ui/react';
import { getMonthLabel, MONTHS } from '../../utils/month';

type MonthSelectProps = {
  year: number;
  /** Month number 1-12 */
  value: number;
  onChange: (month: number) => void;
  ariaLabel: string;
  label?: string;
};

const MonthSelect = ({ year, value, onChange, ariaLabel, label }: MonthSelectProps) => (
  <Box flex={{ base: '1', md: 'none' }} w={{ md: '48' }}>
    {label ? (
      <Text fontSize="xs" color="fg.muted" fontWeight="medium" mb="1">
        {label}
      </Text>
    ) : null}
    <NativeSelect.Root>
      <NativeSelect.Field
        rounded="lg"
        bg="bg.panel"
        aria-label={ariaLabel}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
      >
        {MONTHS.map((month) => (
          <option key={month} value={month}>
            {getMonthLabel(month)} {year}
          </option>
        ))}
      </NativeSelect.Field>
      <NativeSelect.Indicator />
    </NativeSelect.Root>
  </Box>
);

export default MonthSelect;
