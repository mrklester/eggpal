import { Box, NativeSelect, Text } from '@chakra-ui/react';
import { formatYearMonth, getMonthOptions, type YearMonth } from '../../utils/month';

type MonthSelectProps = {
  value: YearMonth;
  onChange: (value: YearMonth) => void;
  ariaLabel: string;
  label?: string;
};

/** Option value, e.g. "2026-12". */
const toKey = ({ year, month }: YearMonth) => `${year}-${month}`;

const MonthSelect = ({ value, onChange, ariaLabel, label }: MonthSelectProps) => (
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
        value={toKey(value)}
        onChange={(e) => {
          const [year, month] = e.target.value.split('-').map(Number);
          onChange({ year, month });
        }}
      >
        {getMonthOptions().map((option) => (
          <option key={toKey(option)} value={toKey(option)}>
            {formatYearMonth(option)}
          </option>
        ))}
      </NativeSelect.Field>
      <NativeSelect.Indicator />
    </NativeSelect.Root>
  </Box>
);

export default MonthSelect;
