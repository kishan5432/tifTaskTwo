"use client";
import { Box, Text, Flex } from "@chakra-ui/react";
import { useFormContext } from "../context/FormContext";

export default function PreviewCard() {
  const { formData } = useFormContext();

  return (
    <Box w="100%" maxW="380px" minW="280px">
      <Flex justify="space-between" align="center" mb={3}>
        <Text fontStyle="italic" color="gray.500">Draft</Text>
        <Box bg="red.500" color="white" px={4} py={1} borderRadius="md" fontSize="sm" fontStyle="italic">
          Preview
        </Box>
      </Flex>

      <Box bg="blue.900" color="white" p={4} borderRadius="md" mb={4}>
        <Flex justify="space-between" align="center">
          <Text fontWeight="bold" fontSize="lg">
            {formData.requestTitle || "—"}
          </Text>
          <Flex align="center" gap={1}>
            <Text fontSize="xs" color="gray.300">OPENINGS</Text>
            <Text fontWeight="bold" fontSize="lg">{formData.numberOfOpenings || "—"}</Text>
          </Flex>
        </Flex>
      </Box>

      <Box border="1px solid" borderColor="gray.200" borderRadius="md" p={4}>
        <Text fontWeight="bold" fontSize="xs" letterSpacing="wider" mb={4}>
          REQUISITONS DETAILS
        </Text>
        <Flex gap={6} mb={4} wrap="wrap">
          <Box>
            <Text fontSize="xs" color="gray.500" mb={1}>OWNER</Text>
            <Text fontWeight="bold" color="blue.700">{formData.owner || "—"}</Text>
          </Box>
          <Box>
            <Text fontSize="xs" color="gray.500" mb={1}>URGENCY</Text>
            <Text fontWeight="bold">{formData.urgency || "—"}</Text>
          </Box>
          <Box>
            <Text fontSize="xs" color="gray.500" mb={1}>EMPLOYMENT TYPE</Text>
            <Text fontWeight="bold">{formData.employmentType || "—"}</Text>
          </Box>
        </Flex>
        <Box>
          <Text fontSize="xs" color="gray.500" mb={1}>GENDER PREFERENCE</Text>
          <Text fontWeight="bold">{formData.genderPreference || "—"}</Text>
        </Box>
      </Box>
    </Box>
  );
}
