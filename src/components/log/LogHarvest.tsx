import { Field, Input, SimpleGrid } from '@chakra-ui/react';
import LogFormPage from './LogFormPage';
import { useForm } from 'react-hook-form';
import { useLogHarvest } from '../../hooks/Log';
import { toast } from 'react-toastify';
import axios from 'axios';

interface FormValues {
  small: number;
  medium: number;
  large: number;
  xlarge: number;
}

const EGG_SIZES = [
  { name: 'small', label: 'Small' },
  { name: 'medium', label: 'Medium' },
  { name: 'large', label: 'Large' },
  { name: 'xlarge', label: 'XLarge' },
] as const;

const LogHarvest = () => {
  const logHarvestMutation = useLogHarvest();
  const { register, handleSubmit, reset } = useForm<FormValues>();

  const onSubmit = handleSubmit((data) => {
    if (logHarvestMutation.isPending) return;

    logHarvestMutation.mutate(data, {
      onSuccess: (message) => {
        toast.success(message || 'Harvest saved.');
        reset();
      },
      onError: (err) => {
        const msg = axios.isAxiosError(err) ? (err.response?.data as string) || err.message : (err as Error).message;
        toast.error(msg || 'Failed to save harvest.');
      },
    });
  });

  return (
    <LogFormPage
      title="Log Harvest"
      description="Enter how many eggs you collected for each size."
      submitLabel="Save Harvest"
      isSaving={logHarvestMutation.isPending}
      onSubmit={onSubmit}
    >
      <SimpleGrid columns={2} gap="4">
        {EGG_SIZES.map(({ name, label }) => (
          <Field.Root key={name}>
            <Field.Label>{label}</Field.Label>
            <Input {...register(name)} type="number" inputMode="numeric" placeholder="0" size="lg" rounded="lg" />
          </Field.Root>
        ))}
      </SimpleGrid>
    </LogFormPage>
  );
};

export default LogHarvest;
