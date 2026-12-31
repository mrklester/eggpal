import type { ReactNode } from 'react';
import { Flex, Heading, HStack, IconButton, Stack, Text } from '@chakra-ui/react';
import { FiArrowLeft } from 'react-icons/fi';
import { Link } from 'react-router-dom';

type PageHeaderProps = {
  title: string;
  description?: string;
  backTo?: string;
  backLabel?: string;
  /** Controls shown on the right, e.g. a month picker. */
  children?: ReactNode;
};

const PageHeader = ({ title, description, backTo, backLabel = 'Back', children }: PageHeaderProps) => (
  <Flex justify="space-between" align={{ base: 'stretch', md: 'end' }} direction={{ base: 'column', md: 'row' }} gap="4">
    <HStack gap="3" align="start">
      {backTo ? (
        <IconButton asChild aria-label={backLabel} variant="outline" colorPalette="gray" size="sm" rounded="full" bg="bg.panel">
          <Link to={backTo}>
            <FiArrowLeft />
          </Link>
        </IconButton>
      ) : null}
      <Stack gap="1">
        <Heading as="h1" size="2xl" letterSpacing="tight">
          {title}
        </Heading>
        {description ? (
          <Text color="fg.muted" fontSize="sm">
            {description}
          </Text>
        ) : null}
      </Stack>
    </HStack>
    {children}
  </Flex>
);

export default PageHeader;
