import { Field, Input, InputGroup, NativeSelect, SimpleGrid } from '@chakra-ui/react';
import LogFormPage from './LogFormPage';
import { useForm } from 'react-hook-form';
import { useLogSales } from '../../hooks/Log';
import { EGGS_PER_TRAY } from '../../utils/eggSize';
import { toast } from 'react-toastify';
import axios from 'axios';

interface FormValues {
  eggSize: string;
  amount: number;
  trays: number;
  pieces: number;
}

const LogSales = () => {
  const logSalesMutation = useLogSales();
  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormValues>();
  const onSubmit = handleSubmit((data) => {
    if (logSalesMutation.isPending) return;

    const trays = Number.isFinite(data.trays) ? data.trays : 0;
    const pieces = Number.isFinite(data.pieces) ? data.pieces : 0;
    const eggSalesCount = trays * EGGS_PER_TRAY + pieces;

    logSalesMutation.mutate(
      {
        eggSize: data.eggSize,
        amount: data.amount,
        eggSalesCount,
      },
      {
        onSuccess: (message) => {
          toast.success(message || 'Sales saved.');
          reset();
        },
        onError: (err) => {
          const msg = axios.isAxiosError(err) ? (err.response?.data as string) || err.message : (err as Error).message;
          toast.error(msg || 'Failed to save sales.');
        },
      },
    );
  });

  return (
    <LogFormPage
      title="Log Sales"
      description="Record the egg size, amount, and quantity sold."
      submitLabel="Save Sales"
      isSaving={logSalesMutation.isPending}
      onSubmit={onSubmit}
    >
      <Field.Root invalid={!!errors.eggSize}>
        <Field.Label>Egg Size</Field.Label>
        <NativeSelect.Root size="lg">
          <NativeSelect.Field
            rounded="lg"
            defaultValue=""
            {...register('eggSize', {
              required: 'Egg size is required',
            })}
          >
            <option value="">Select egg size</option>
            <option value="small">Small</option>
            <option value="medium">Medium</option>
            <option value="large">Large</option>
            <option value="xlarge">XLarge</option>
          </NativeSelect.Field>
          <NativeSelect.Indicator />
        </NativeSelect.Root>
        <Field.ErrorText>{errors.eggSize?.message}</Field.ErrorText>
      </Field.Root>
      <Field.Root>
        <Field.Label>Amount</Field.Label>
        <InputGroup startElement="₱">
          <Input
            type="number"
            inputMode="decimal"
            placeholder="Enter amount"
            size="lg"
            rounded="lg"
            {...register('amount', { valueAsNumber: true, min: 0 })}
          />
        </InputGroup>
      </Field.Root>
      <SimpleGrid columns={2} gap="4">
        <Field.Root>
          <Field.Label>Trays</Field.Label>
          <Input
            type="number"
            inputMode="numeric"
            placeholder="0"
            size="lg"
            rounded="lg"
            {...register('trays', {
              valueAsNumber: true,
              min: 0,
            })}
          />
          <Field.HelperText>1 tray = {EGGS_PER_TRAY} eggs</Field.HelperText>
        </Field.Root>
        <Field.Root>
          <Field.Label>Extra pieces</Field.Label>
          <Input
            type="number"
            inputMode="numeric"
            placeholder="0"
            size="lg"
            rounded="lg"
            {...register('pieces', {
              valueAsNumber: true,
              min: 0,
            })}
          />
        </Field.Root>
      </SimpleGrid>
    </LogFormPage>
  );
};

export default LogSales;
