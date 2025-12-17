import { AxiosError } from "axios";
import { toast } from "sonner";

type ApiErrorResponse = {
  msg?: string;
};

export function handleApiError(error: unknown) {
  let msg = "Something went wrong";

  if (error instanceof AxiosError) {
    msg =
      (error as AxiosError<ApiErrorResponse>).response?.data?.msg ||
      error.message ||
      msg;
  } else if (error instanceof Error) {
    msg = error.message;
  }

  toast.error(msg);
}

export const getErrorMessage = (error: any) => {
  let msg = "Something went wrong!.";
  console.log("Error is here : ", error);

  msg = (error as AxiosError<any>).response?.data?.msg || error?.message || msg;
  return msg;
};
