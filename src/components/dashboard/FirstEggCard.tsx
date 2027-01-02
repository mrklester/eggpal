import { Button, Field, HStack, Input, Skeleton, Stack, Text } from '@chakra-ui/react';
import axios from 'axios';
import { useState, type FormEvent } from 'react';
import { LuEgg } from 'react-icons/lu';
import { toast } from 'react-toastify';
import type { FirstEggResponse } from '../../entity/response/FirstEggResponse';
import { useGetFirstEgg, useSaveArrivalDate } from '../../hooks/Dashboard';
import { formatDate, getToday } from '../../utils/date';
import Card from '../common/Card';
import IconBadge from '../common/IconBadge';

const getHeadline = ({ firstEggDate, days }: FirstEggResponse) => {
  const count = days ?? 0;
  const dayText = `${count} ${count === 1 ? 'day' : 'days'}`;

  if (firstEggDate) return count === 0 ? 'First egg on the day they arrived' : `First egg after ${dayText}`;
  return count === 0 ? 'No eggs yet' : `No eggs yet after ${dayText}`;
};

type ArrivalDateFormProps = {
  initialDate: string;
  /** Left out the first time, when there is no saved date to go back to. */
  onCancel?: () => void;
  onSaved: () => void;
};

const ArrivalDateForm = ({ initialDate, onCancel, onSaved }: ArrivalDateFormProps) => {
  const [date, setDate] = useState(initialDate);
  const saveMutation = useSaveArrivalDate();

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (saveMutation.isPending) return;

    saveMutation.mutate(date, {
      onSuccess: (message) => {
        toast.success(message);
        onSaved();
      },
      onError: (err) => {
        const response = axios.isAxiosError(err) ? err.response?.data : undefined;
        toast.error(typeof response === 'string' && response ? response : 'Failed to save the arrival date.');
      },
    });
  };

  return (
    <form onSubmit={onSubmit}>
      <Stack gap="3">
        <Field.Root required>
          <Field.Label fontSize="md">When did the chickens arrive?</Field.Label>
          <Input
            type="date"
            value={date}
            max={getToday()}
            onChange={(event) => setDate(event.target.value)}
            size="lg"
            rounded="lg"
            maxW="xs"
          />
        </Field.Root>
        <HStack>
          <Button type="submit" rounded="lg" loading={saveMutation.isPending}>
            Save
          </Button>
          {onCancel ? (
            <Button variant="ghost" rounded="lg" onClick={onCancel} disabled={saveMutation.isPending}>
              Cancel
            </Button>
          ) : null}
        </HStack>
      </Stack>
    </form>
  );
};

/** Days from the chickens' arrival to their first egg. Not tied to the month picked on the dashboard. */
const FirstEggCard = () => {
  const { data, isLoading } = useGetFirstEgg();
  const [isEditing, setIsEditing] = useState(false);

  const renderContent = () => {
    if (isLoading) return <Skeleton height="14" rounded="md" />;
    if (!data) return <Text color="fg.error">Failed to load the first egg.</Text>;

    if (!data.arrivalDate || isEditing) {
      return (
        <ArrivalDateForm
          initialDate={data.arrivalDate ?? ''}
          onCancel={data.arrivalDate ? () => setIsEditing(false) : undefined}
          onSaved={() => setIsEditing(false)}
        />
      );
    }

    return (
      <HStack justify="space-between" gap="3">
        <Stack gap="0.5" minW={0}>
          <Text fontSize="2xl" lineHeight="2rem" fontWeight="semibold" letterSpacing="tight">
            {getHeadline(data)}
          </Text>
          <Text color="fg.muted">
            Arrived {formatDate(data.arrivalDate)}
            {data.firstEggDate ? ` · First egg ${formatDate(data.firstEggDate)}` : ''}
          </Text>
        </Stack>
        <Button variant="outline" size="sm" rounded="lg" aria-label="Edit arrival date" onClick={() => setIsEditing(true)}>
          Edit
        </Button>
      </HStack>
    );
  };

  return (
    <Card>
      <HStack gap="4" align="flex-start">
        <IconBadge icon={LuEgg} />
        <Stack flex="1" minW={0}>
          {renderContent()}
        </Stack>
      </HStack>
    </Card>
  );
};

export default FirstEggCard;
