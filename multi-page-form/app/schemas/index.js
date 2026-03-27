import * as yup from "yup";

const required = "This field is required.";

export const requisitionSchema = yup.object({
  requestTitle: yup.string().required(required),
  owner: yup.string().required(required),
  hiringManager: yup.string().required(required),
  numberOfOpenings: yup.number().typeError(required).min(1, "Must be at least 1.").required(required),
  urgency: yup.string().required(required),
  employmentType: yup.string().required(required),
  genderPreference: yup.string().required(required),
});

export const jobSchema = yup.object({
  jobTitle: yup.string().required(required),
  jobDescription: yup.string().required(required),
  jobLocation: yup.string().required(required),
});

export const interviewSchema = yup.object({
  interviewMode: yup.string().required(required),
  interviewDuration: yup.string().required(required),
  interviewLanguage: yup.string().required(required),
});
