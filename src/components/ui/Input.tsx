import {
  useState,
  type HTMLAttributes,
  type HTMLInputTypeAttribute,
} from "react";
import { IoEyeOffOutline, IoEyeOutline } from "react-icons/io5";
import "../../assets/styles/input.css";
import Icon from "../../components/ui/Icon";

interface InputProps extends HTMLAttributes<HTMLInputElement> {
  label: string;
  eyeIcon?: boolean;
  locIcon?: boolean;
  calIcon?: boolean;

  inputClassName?: string;   // majburiy emas ✅
  required?: boolean;
  placeholder?: string;      // optional ✅
  type?: HTMLInputTypeAttribute; // optional ✅
}

const Input = ({
  label,
  eyeIcon,
  locIcon,
  calIcon,
  required,
  inputClassName = "w-full", // default qiymat ✅
  type = "text",             // default qiymat ✅
  ...props
}: InputProps) => {
  const [visible, setVisible] = useState<HTMLInputTypeAttribute>(type);

  const handleTypeChangeInput = () => {
    if (visible === "password") {
      return setVisible("text");
    }
    setVisible("password");
  };

  return (
    <div className="flex flex-col gap-y-2">
      <label className="input-label">{label}</label>
      <div className="relative">
        <input
          type={visible}
          className={`input ${inputClassName}`}
          required={required}
          placeholder={props.placeholder}
          {...props}
        />
        {eyeIcon && (
          <button
            type="button"
            className="absolute cursor-pointer z-50 bg-transparent top-1/2 -translate-y-1/2 right-4 flex items-center"
            onClick={handleTypeChangeInput}
          >
            {visible === "password" ? (
              <IoEyeOutline className="size-5" />
            ) : (
              <IoEyeOffOutline className="size-5" />
            )}
          </button>
        )}
        {locIcon && (
          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500">
            <Icon.Location />
          </span>
        )}
        {calIcon && (
          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500">
            <Icon.Calendar />
          </span>
        )}
      </div>
    </div>
  );
};

export default Input;
