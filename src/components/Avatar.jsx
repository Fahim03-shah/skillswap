import { useEffect, useState } from "react";

// Shows the user's photo, falling back to their initial if the URL is missing or broken.
const Avatar = ({ user, className = "h-10 w-10" }) => {
  const [broken, setBroken] = useState(false);

  // Retry loading when the photo URL changes (e.g. after a profile update)
  useEffect(() => setBroken(false), [user?.photoURL]);
  const initial = (user?.displayName || user?.email || "U").charAt(0).toUpperCase();

  if (!user?.photoURL || broken) {
    return (
      <div
        className={`flex items-center justify-center rounded-full bg-brand-500 font-bold text-white ${className}`}
        title={user?.displayName || ""}
      >
        {initial}
      </div>
    );
  }

  return (
    <img
      src={user.photoURL}
      alt={user.displayName || "User avatar"}
      referrerPolicy="no-referrer"
      onError={() => setBroken(true)}
      className={`rounded-full object-cover ${className}`}
    />
  );
};

export default Avatar;
