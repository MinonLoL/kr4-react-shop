import { useCallback, useRef, useState } from 'react';

/**
 * Доступная валидация формы с поддержкой aria-invalid, role="alert"
 * и переводом фокуса на первое невалидное поле.
 */
export function useAccessibleForm(initialValues, onSuccess) {
  const formRef = useRef(null);
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});

  const handleFieldChange = useCallback((event) => {
    const field = event.target;
    const { name, type, checked, value } = field;
    setValues((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    if (field.willValidate) {
      setErrors((prev) => ({
        ...prev,
        [name]: !field.checkValidity(),
      }));
    }
  }, []);

  const resetForm = useCallback(() => {
    setValues(initialValues);
    setErrors({});
  }, [initialValues]);

  const handleSubmit = useCallback(
    (event) => {
      event.preventDefault();
      const form = formRef.current;
      if (!form) return;

      let firstInvalid = null;
      const nextErrors = {};

      Array.from(form.elements).forEach((field) => {
        if (!field.willValidate || !field.name) return;
        const invalid = !field.checkValidity();
        nextErrors[field.name] = invalid;
        if (invalid && !firstInvalid) {
          firstInvalid = field;
        }
      });

      setErrors(nextErrors);

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      onSuccess?.(values);
      resetForm();
    },
    [onSuccess, resetForm, values]
  );

  return {
    formRef,
    values,
    errors,
    handleFieldChange,
    handleSubmit,
    resetForm,
  };
}
