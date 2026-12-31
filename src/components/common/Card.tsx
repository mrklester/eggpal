import { Box, type BoxProps } from '@chakra-ui/react';

/** Standard surface used for every panel in the app. */
const Card = (props: BoxProps) => (
  <Box bg="bg.panel" borderWidth="1px" borderColor="border" rounded="2xl" p="5" {...props} />
);

export default Card;
