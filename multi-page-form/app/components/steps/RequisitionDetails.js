"use client";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { Box, Field, Input, NativeSelect, Stack } from "@chakra-ui/react";
import { requisitionSchema } from "../../schemas";
import { useFormContext } from "../../context/FormContext";

export default function RequisitionDetails({ onNext }) {
  const { formData, updateFormData } = useFormContext();
  const { register, handleSubmit, watch, formState: { errors } } = useForm({
    resolver: yupResolver(requisitionSchema),
    defaultValues: {
      requestTitle: formData.requestTitle,
      owner: formData.owner,
      hiringManager: formData.hiringManager,
      numberOfOpenings: formData.numberOfOpenings,
      urgency: formData.urgency,
      employmentType: formData.employmentType,
      genderPreference: formData.genderPreference,
    },
  });

  const values = watch();
  useEffect(() => { updateFormData(values); }, [JSON.stringify(values)]);

  return (
    <form id="step-form" onSubmit={handleSubmit(onNext)}>
      <Stack gap={4}>
        <Field.Root invalid={!!errors.requestTitle}>
          <Field.Label>Request Title</Field.Label>
          <Input {...register("requestTitle")} />
          <Field.ErrorText>{errors.requestTitle?.message}</Field.ErrorText>
        </Field.Root>

        <Field.Root invalid={!!errors.owner}>
          <Field.Label>Owner</Field.Label>
          <Input {...register("owner")} />
          <Field.ErrorText>{errors.owner?.message}</Field.ErrorText>
        </Field.Root>

        <Field.Root invalid={!!errors.hiringManager}>
          <Field.Label>Hiring Manager</Field.Label>
          <Input {...register("hiringManager")} />
          <Field.ErrorText>{errors.hiringManager?.message}</Field.ErrorText>
        </Field.Root>

        <Field.Root invalid={!!errors.numberOfOpenings}>
          <Field.Label>Number of Openings</Field.Label>
          <Input type="number" {...register("numberOfOpenings")} />
          <Field.ErrorText>{errors.numberOfOpenings?.message}</Field.ErrorText>
        </Field.Root>

        <Field.Root invalid={!!errors.urgency}>
          <Field.Label>Urgency</Field.Label>
          <NativeSelect.Root>
            <NativeSelect.Field {...register("urgency")}>
              <option value="">Select...</option>
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </NativeSelect.Field>
            <NativeSelect.Indicator />
          </NativeSelect.Root>
          <Field.ErrorText>{errors.urgency?.message}</Field.ErrorText>
        </Field.Root>

        <Field.Root invalid={!!errors.employmentType}>
          <Field.Label>Employment Type</Field.Label>
          <NativeSelect.Root>
            <NativeSelect.Field {...register("employmentType")}>
              <option value="">Select...</option>
              <option value="Permanent">Permanent</option>
              <option value="Contract">Contract</option>
              <option value="Freelance">Freelance</option>
            </NativeSelect.Field>
            <NativeSelect.Indicator />
          </NativeSelect.Root>
          <Field.ErrorText>{errors.employmentType?.message}</Field.ErrorText>
        </Field.Root>

        <Field.Root invalid={!!errors.genderPreference}>
          <Field.Label>Gender Preference</Field.Label>
          <NativeSelect.Root>
            <NativeSelect.Field {...register("genderPreference")}>
              <option value="">Select...</option>
              <option value="No Preference">No Preference</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </NativeSelect.Field>
            <NativeSelect.Indicator />
          </NativeSelect.Root>
          <Field.ErrorText>{errors.genderPreference?.message}</Field.ErrorText>
        </Field.Root>
      </Stack>
    </form>
  );
}
