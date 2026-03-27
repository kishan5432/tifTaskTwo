"use client";
import { createContext, useContext, useState } from "react";

const FormContext = createContext(null);

export function FormProvider({ children }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    requestTitle: "", owner: "", hiringManager: "", numberOfOpenings: "",
    urgency: "", employmentType: "", genderPreference: "",
    jobTitle: "", jobDescription: "", jobLocation: "",
    interviewMode: "", interviewDuration: "", interviewLanguage: "",
  });

  const initialData = { requestTitle: "", owner: "", hiringManager: "", numberOfOpenings: "", urgency: "", employmentType: "", genderPreference: "", jobTitle: "", jobDescription: "", jobLocation: "", interviewMode: "", interviewDuration: "", interviewLanguage: "" };
  const updateFormData = (data) => setFormData((prev) => ({ ...prev, ...data }));
  const nextStep = () => setCurrentStep((s) => s + 1);
  const prevStep = () => setCurrentStep((s) => s - 1);
  const resetForm = () => { setFormData(initialData); setCurrentStep(0); };

  return (
    <FormContext.Provider value={{ formData, updateFormData, currentStep, nextStep, prevStep, resetForm }}>
      {children}
    </FormContext.Provider>
  );
}

export const useFormContext = () => useContext(FormContext);
