import toast from "react-hot-toast";

export function handleApiError(error, defaultMessage = "Произошла ошибка") {
  const message = error?.response?.data?.message || defaultMessage;
  toast.error(message);
  console.error(error);
}
