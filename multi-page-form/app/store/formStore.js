import { create } from "zustand";

const initialData = {
  requestTitle: "", owner: "", hiringManager: "", numberOfOpenings: "",
  urgency: "", employmentType: "", genderPreference: "",
  jobTitle: "", jobDescription: "", jobLocation: "",
  interviewMode: "", interviewDuration: "", interviewLanguage: "",
};

export const useFormStore = create((set) => ({
  formData: { ...initialData },
  currentStep: 0,
  updateFormData: (data) => set((state) => ({ formData: { ...state.formData, ...data } })),
  nextStep: () => set((state) => ({ currentStep: state.currentStep + 1 })),
  prevStep: () => set((state) => ({ currentStep: state.currentStep - 1 })),
  resetForm: () => set({ formData: { ...initialData }, currentStep: 0 }),
}));
