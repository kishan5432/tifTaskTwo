import { FormProvider } from "./context/FormContext";
import MultiStepForm from "./components/MultiStepForm";

export default function Home() {
  return (
    <FormProvider>
      <MultiStepForm />
    </FormProvider>
  );
}
