"use client";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { Field, Input, Stack } from "@chakra-ui/react";
import { interviewSchema } from "../../schemas";
import { useFormContext } from "../../context/FormContext";

export default function InterviewSettings({ onNext }) {
  const { formData, updateFormData, resetForm } = useFormContext();
  const { register, handleSubmit, watch, formState: { errors } } = useForm({
    resolver: yupResolver(interviewSchema),
    defaultValues: {
      interviewMode: formData.interviewMode,
      interviewDuration: formData.interviewDuration,
      interviewLanguage: formData.interviewLanguage,
    },
  });

  const values = watch();
  useEffect(() => { updateFormData(values); }, [JSON.stringify(values)]);

  const onSubmit = (data) => {
    const finalData = { ...formData, ...data };
    console.log("Form submitted:", finalData);
    alert("Form submitted! Check console for values.");
    resetForm();
  };

  return (
    <form id="step-form" onSubmit={handleSubmit(onSubmit)}>
      <Stack gap={4}>
        <Field.Root invalid={!!errors.interviewMode}>
          <Field.Label>Interview Mode</Field.Label>
          <Input {...register("interviewMode")} />
          <Field.ErrorText>{errors.interviewMode?.message}</Field.ErrorText>
        </Field.Root>

        <Field.Root invalid={!!errors.interviewDuration}>
          <Field.Label>Interview Duration</Field.Label>
          <Input {...register("interviewDuration")} />
          <Field.ErrorText>{errors.interviewDuration?.message}</Field.ErrorText>
        </Field.Root>

        <Field.Root invalid={!!errors.interviewLanguage}>
          <Field.Label>Interview Language</Field.Label>
          <Input {...register("interviewLanguage")} />
          <Field.ErrorText>{errors.interviewLanguage?.message}</Field.ErrorText>
        </Field.Root>
      </Stack>
    </form>
  );
}
