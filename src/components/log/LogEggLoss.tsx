import { Field, Input, NativeSelect } from '@chakra-ui/react';
import axios from 'axios';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import type { EggLossPayload } from '../../entity/payload/EggLossPayload';
import { useLogEggLoss } from '../../hooks/Log';
import { EGG_SIZES } from '../../utils/eggSize';
import LogFormPage from './LogFormPage';

const LogEggLoss = () => {
  const logEggLossMutation = useLogEggLoss();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<EggLossPayload>();

  const onSubmit = handleSubmit((data) => {
    if (logEggLossMutation.isPending) return;

    logEggLossMutation.mutate(data, {
      onSuccess: () => {
        toast.success('Saved.');
        reset();
      },
      onError: (err) => {
        const msg = axios.isAxiosError(err) ? (err.response?.data as string) || err.message : err.message;
        toast.error(msg || 'Failed to save.');
      },
    });
  });

  return (
    <LogFormPage
      title="Log Broken or Used Eggs"
      description="Record eggs that were not sold, so your eggs left stays correct."
      submitLabel="Save Eggs"
      isSaving={logEggLossMutation.isPending}
      onSubmit={onSubmit}
    >
      <Field.Root invalid={!!errors.eggSize}>
        <Field.Label>Egg Size</Field.Label>
        <NativeSelect.Root size="lg">
          <NativeSelect.Field rounded="lg" defaultValue="" {...register('eggSize', { required: 'Egg size is required' })}>
            <option value="">Select egg size</option>
            {EGG_SIZES.map(({ key, label }) => (
              <option key={key} value={key}>
                {label}
              </option>
            ))}
          </NativeSelect.Field>
          <NativeSelect.Indicator />
        </NativeSelect.Root>
        <Field.ErrorText>{errors.eggSize?.message}</Field.ErrorText>
      </Field.Root>
      <Field.Root invalid={!!errors.reason}>
        <Field.Label>What happened?</Field.Label>
        <NativeSelect.Root size="lg">
          <NativeSelect.Field rounded="lg" defaultValue="" {...register('reason', { required: 'Reason is required' })}>
            <option value="">Select a reason</option>
            <option value="broken">Broken</option>
            <option value="eaten">Eaten</option>
            <option value="given away">Given away</option>
          </NativeSelect.Field>
          <NativeSelect.Indicator />
        </NativeSelect.Root>
        <Field.ErrorText>{errors.reason?.message}</Field.ErrorText>
      </Field.Root>
      <Field.Root invalid={!!errors.quantity}>
        <Field.Label>Number of eggs</Field.Label>
        <Input
          type="number"
          inputMode="numeric"
          placeholder="0"
          size="lg"
          rounded="lg"
          {...register('quantity', {
            valueAsNumber: true,
            validate: (value) => (Number.isInteger(value) && value > 0) || 'Enter at least 1 egg',
          })}
        />
        <Field.ErrorText>{errors.quantity?.message}</Field.ErrorText>
      </Field.Root>
    </LogFormPage>
  );
};

export default LogEggLoss;
