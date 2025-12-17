import { useState } from "react";
import {
  UseFormRegister,
  FieldErrors,
  UseFormRegisterReturn,
} from "react-hook-form";
import { Eye, EyeOff } from "lucide-react"; // optional, for toggle icons

interface PasswordInputProps {
  label: string;
  placeholder?: string;
  register: UseFormRegisterReturn;
  name: string;
  error?: string;
}

const PasswordInput: React.FC<PasswordInputProps> = ({
  label,
  placeholder,
  register,
  name,
  error,
}) => {
  const [showPassword, setShowPassword] = useState(false);

  const togglePassword = () => {
    setShowPassword((prev) => !prev);
  };

  return (
    <div className="space-y-1 relative">
      <label className="text-sm font-medium">{label}</label>
      <div className="relative">
        <input
          type={showPassword ? "text" : "password"}
          placeholder={placeholder || "••••••••"}
          {...register}
          className="w-full pr-10 border rounded-md px-3 py-2 focus:outline-none focus:ring focus:ring-blue-400"
        />
        <button
          type="button"
          onClick={togglePassword}
          className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500"
        >
          {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
};

export default PasswordInput;
