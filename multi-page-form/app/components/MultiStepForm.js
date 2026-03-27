"use client";
import { Box, Flex, Text, Button, HStack } from "@chakra-ui/react";
import { useFormContext } from "../context/FormContext";
import RequisitionDetails from "./steps/RequisitionDetails";
import JobDetails from "./steps/JobDetails";
import InterviewSettings from "./steps/InterviewSettings";
import PreviewCard from "./PreviewCard";

const TABS = ["Requisition Details", "Job Details", "Interview Settings"];

const STEPS = [RequisitionDetails, JobDetails, InterviewSettings];

export default function MultiStepForm() {
  const { currentStep, nextStep, prevStep } = useFormContext();
  const StepComponent = STEPS[currentStep];

  return (
    <Box p={8} maxW="1200px" mx="auto" w="100%">
      <Text fontSize="2xl" fontWeight="bold" mb={6}>Create Candidate Requisition</Text>

      {/* Tabs */}
      <HStack gap={0} borderBottom="2px solid" borderColor="gray.200" mb={8}>
        {TABS.map((tab, i) => (
          <Box
            key={tab}
            pb={3}
            px={6}
            borderBottom="2px solid"
            borderColor={currentStep === i ? "blue.600" : "transparent"}
            color={currentStep === i ? "blue.600" : "gray.400"}
            fontWeight={currentStep === i ? "bold" : "normal"}
            cursor="default"
          >
            {tab}
          </Box>
        ))}
      </HStack>

      {/* Form + Preview */}
      <Flex gap={8} align="flex-start">
        <Box flex={1}>
          {currentStep < STEPS.length && (
            <StepComponent onNext={nextStep} />
          )}
        </Box>
        <PreviewCard />
      </Flex>

      {/* Navigation */}
      <Flex justify="center" align="center" mt={8} gap={4}>
        <Button
          onClick={prevStep}
          disabled={currentStep === 0}
          borderRadius="md"
          size="lg"
          px={8}
          bg="gray.200"
          color="gray.600"
          border="none"
          _hover={{ bg: "gray.300" }}
        >
          Previous
        </Button>
        <Button
          type="submit"
          form="step-form"
          borderRadius="md"
          size="lg"
          px={8}
          bg="red.500"
          color="white"
          _hover={{ bg: "red.600" }}
        >
          {currentStep === STEPS.length - 1 ? "Submit" : "Next"}
        </Button>
      </Flex>
    </Box>
  );
}
