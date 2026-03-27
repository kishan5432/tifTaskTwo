"use client";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { Field, Input, Textarea, Stack } from "@chakra-ui/react";
import { jobSchema } from "../../schemas";
import { useFormContext } from "../../context/FormContext";

export default function JobDetails({ onNext }) {
  const { formData, updateFormData } = useFormContext();
  const { register, handleSubmit, watch, formState: { errors } } = useForm({
    resolver: yupResolver(jobSchema),
    defaultValues: {
      jobTitle: formData.jobTitle,
      jobDescription: formData.jobDescription,
      jobLocation: formData.jobLocation,
    },
  });

  const values = watch();
  useEffect(() => { updateFormData(values); }, [JSON.stringify(values)]);

  return (
    <form id="step-form" onSubmit={handleSubmit(onNext)}>
      <Stack gap={4}>
        <Field.Root invalid={!!errors.jobTitle}>
          <Field.Label>Job Title</Field.Label>
          <Input {...register("jobTitle")} />
          <Field.ErrorText>{errors.jobTitle?.message}</Field.ErrorText>
        </Field.Root>

        <Field.Root invalid={!!errors.jobDescription}>
          <Field.Label>Job Description</Field.Label>
          <Textarea {...register("jobDescription")} rows={4} />
          <Field.ErrorText>{errors.jobDescription?.message}</Field.ErrorText>
        </Field.Root>

        <Field.Root invalid={!!errors.jobLocation}>
          <Field.Label>Job Location</Field.Label>
          <Input {...register("jobLocation")} />
          <Field.ErrorText>{errors.jobLocation?.message}</Field.ErrorText>
        </Field.Root>
      </Stack>
    </form>
  );
}
