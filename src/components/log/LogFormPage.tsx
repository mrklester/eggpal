import type { FormEventHandler, ReactNode } from 'react';
import { Box, Button, Stack } from '@chakra-ui/react';
import Card from '../common/Card';
import PageHeader from '../common/PageHeader';
import EssLayout from '../layouts/EssLayout';

type LogFormPageProps = {
  title: string;
  description: string;
  submitLabel: string;
  isSaving: boolean;
  onSubmit: FormEventHandler<HTMLFormElement>;
  children: ReactNode;
};

/** Shared page for the ESS forms. The save button stays at the bottom of the screen on phones. */
const LogFormPage = ({ title, description, submitLabel, isSaving, onSubmit, children }: LogFormPageProps) => (
  <EssLayout>
    <PageHeader title={title} description={description} backTo="/log-homepage" backLabel="Back to log home" />
    <form onSubmit={onSubmit}>
      <Card mb={{ base: '20', md: '0' }}>
        <Stack gap="5">{children}</Stack>
        <Box
          position={{ base: 'fixed', md: 'static' }}
          insetX="0"
          bottom="0"
          zIndex="docked"
          p={{ base: '4', md: '0' }}
          mt={{ md: '6' }}
          bg="bg.panel"
          borderTopWidth={{ base: '1px', md: '0' }}
        >
          <Button type="submit" w="full" size="lg" rounded="xl" loading={isSaving} disabled={isSaving}>
            {submitLabel}
          </Button>
        </Box>
      </Card>
    </form>
  </EssLayout>
);

export default LogFormPage;
