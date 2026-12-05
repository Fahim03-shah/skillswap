import { FcGoogle } from "react-icons/fc";

const GoogleButton = ({ onClick, disabled }) => (
  <button type="button" onClick={onClick} disabled={disabled} className="btn-outline w-full py-3">
    <FcGoogle className="text-xl" /> Continue with Google
  </button>
);

export default GoogleButton;
