import { Field, Input, InputGroup, NativeSelect } from '@chakra-ui/react';
import LogFormPage from './LogFormPage';
import { useForm } from 'react-hook-form';
import { useLogExpenses } from '../../hooks/Log';
import { toast } from 'react-toastify';
import axios from 'axios';

interface FormValues {
  amount: number;
  category: string;
}

const LogExpenses = () => {
  const logExpensesMutation = useLogExpenses();
  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormValues>();
  const onSubmit = handleSubmit((data) => {
    if (logExpensesMutation.isPending) return;

    logExpensesMutation.mutate(data, {
      onSuccess: (message) => {
        toast.success(message || 'Expenses saved.');
        reset();
      },
      onError: (err) => {
        const msg = axios.isAxiosError(err) ? (err.response?.data as string) || err.message : (err as Error).message;
        toast.error(msg || 'Failed to save expenses.');
      },
    });
  });

  return (
    <LogFormPage
      title="Log Expenses"
      description="Record what you spent and what it was for."
      submitLabel="Save Expenses"
      isSaving={logExpensesMutation.isPending}
      onSubmit={onSubmit}
    >
      <Field.Root invalid={!!errors.category}>
        <Field.Label>Expense Category</Field.Label>
        <NativeSelect.Root size="lg">
          <NativeSelect.Field
            rounded="lg"
            defaultValue=""
            {...register('category', {
              required: 'Category is required',
            })}
          >
            <option value="">Select a category</option>
            <option value="feeds">Feeds</option>
            <option value="transportation">Transportation</option>
          </NativeSelect.Field>
          <NativeSelect.Indicator />
        </NativeSelect.Root>
        <Field.ErrorText>{errors.category?.message}</Field.ErrorText>
      </Field.Root>
      <Field.Root>
        <Field.Label>Amount</Field.Label>
        <InputGroup startElement="₱">
          <Input type="number" inputMode="decimal" placeholder="Enter amount" size="lg" rounded="lg" {...register('amount')} />
        </InputGroup>
      </Field.Root>
    </LogFormPage>
  );
};

export default LogExpenses;
