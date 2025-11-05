import { useState } from "react";
import { toast } from "react-toastify";
export const useValidation = (value, validations = []) => {
  const [formData, setFormData] = useState(value);
  const [hasSubmitted, setHasSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // const validateForm = () => {
  //   const missingFields = validations.filter(
  //     (fields) => !formData[fields]?.trim()
  //   );
  //   return missingFields;
  // };
  const validateForm = () => {
    const missingFields = validations.filter((field) => {
      const value = formData[field];

      if (typeof value === "string") {
        return !value.trim();
      }

      return value === undefined || value === null || value === "";
    });

    return missingFields;
  };
  const handleSubmit = (onSuccess) => {
    setHasSubmitted(true);
    const missing = validateForm();
    if (missing.length > 0) {
      console.log();
      toast.error("Please fill in all required fields.");
      return;
    }
    onSuccess(formData);
  };

  return {
    formData,
    setFormData,
    handleChange,
    handleSubmit,
    hasSubmitted,
    setHasSubmitted,
  };
};
