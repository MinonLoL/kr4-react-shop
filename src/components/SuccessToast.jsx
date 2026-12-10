import { useUi } from '../context/UiContext';

export function SuccessToast() {
  const { successText, isSuccessVisible } = useUi();

  return (
    <p
      className="success-message"
      id="success-message"
      role="status"
      hidden={!isSuccessVisible}
    >
      {successText || 'Заявка успешно отправлена!'}
    </p>
  );
}
