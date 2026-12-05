import { useState } from "react";
import { HiOutlineEye, HiOutlineEyeOff } from "react-icons/hi";

// Password field with an eye toggle button inside the input
const PasswordInput = ({ id = "password", name = "password", placeholder = "••••••••", ...rest }) => {
  const [show, setShow] = useState(false);

  return (
    <div className="relative">
      <input
        id={id}
        name={name}
        type={show ? "text" : "password"}
        placeholder={placeholder}
        className="input pr-12"
        {...rest}
      />
      <button
        type="button"
        onClick={() => setShow((s) => !s)}
        aria-label={show ? "Hide password" : "Show password"}
        className="absolute inset-y-0 right-0 flex items-center px-4 text-xl text-stone-500 hover:text-ink"
      >
        {show ? <HiOutlineEyeOff /> : <HiOutlineEye />}
      </button>
    </div>
  );
};

export default PasswordInput;
