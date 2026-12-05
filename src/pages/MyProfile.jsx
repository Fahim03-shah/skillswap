import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { HiOutlineMail, HiOutlinePencil, HiOutlineCalendar, HiOutlineShieldCheck } from "react-icons/hi";
import useAuth from "../hooks/useAuth";
import Avatar from "../components/Avatar";
import firebaseError from "../utils/firebaseError";

const MyProfile = () => {
  const { user, updateUserProfile } = useAuth();
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [name, setName] = useState(user?.displayName || "");
  const [photo, setPhoto] = useState(user?.photoURL || "");

  useEffect(() => {
    document.title = "My Profile | SkillSwap";
  }, []);

  const openEditor = () => {
    setName(user?.displayName || "");
    setPhoto(user?.photoURL || "");
    setEditing(true);
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!name.trim()) {
      toast.error("Name cannot be empty");
      return;
    }
    setSaving(true);
    try {
      await updateUserProfile({ displayName: name.trim(), photoURL: photo.trim() || null });
      toast.success("Profile updated!");
      setEditing(false);
    } catch (err) {
      toast.error(firebaseError(err));
    } finally {
      setSaving(false);
    }
  };

  const joined = user?.metadata?.creationTime
    ? new Date(user.metadata.creationTime).toLocaleDateString(undefined, { dateStyle: "medium" })
    : "—";
  const provider = user?.providerData?.[0]?.providerId === "google.com" ? "Google" : "Email & password";

  return (
    <section className="container-x py-12">
      <div className="mx-auto max-w-3xl">
        <div className="card overflow-hidden" data-aos="fade-up">
          <div className="h-32 bg-gradient-to-r from-brand-400 via-brand-500 to-amber-700 sm:h-40" />
          <div className="px-6 pb-8 sm:px-10">
            <div className="-mt-14 flex flex-col items-center gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-end">
                <Avatar user={user} className="h-28 w-28 border-4 border-white text-4xl shadow-md" />
                <div className="text-center sm:pb-2 sm:text-left">
                  <h1 className="text-2xl font-extrabold">{user?.displayName || "Unnamed user"}</h1>
                  <p className="text-sm text-stone-500">{user?.email}</p>
                </div>
              </div>
              {!editing && (
                <button onClick={openEditor} className="btn-primary">
                  <HiOutlinePencil /> Update Profile
                </button>
              )}
            </div>

            {!editing ? (
              <div className="mt-10 grid gap-4 sm:grid-cols-2">
                <InfoRow icon={<HiOutlineMail />} label="Email" value={user?.email} />
                <InfoRow icon={<HiOutlineShieldCheck />} label="Sign-in method" value={provider} />
                <InfoRow icon={<HiOutlineCalendar />} label="Member since" value={joined} />
                <InfoRow icon={<HiOutlinePencil />} label="User name" value={user?.displayName || "—"} />
              </div>
            ) : (
              <form onSubmit={handleUpdate} className="animate__animated animate__fadeIn mt-10 space-y-5">
                <h2 className="text-xl font-bold">Update your profile</h2>
                <div>
                  <label htmlFor="name" className="label">Name</label>
                  <input
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="input"
                    placeholder="Your name"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="photo" className="label">Photo URL</label>
                  <input
                    id="photo"
                    type="url"
                    value={photo}
                    onChange={(e) => setPhoto(e.target.value)}
                    className="input"
                    placeholder="https://..."
                  />
                </div>
                {photo && (
                  <div className="flex items-center gap-3 text-sm text-stone-500">
                    <Avatar user={{ photoURL: photo, displayName: name }} className="h-12 w-12" key={photo} />
                    Preview
                  </div>
                )}
                <div className="flex flex-col gap-3 sm:flex-row">
                  <button type="submit" disabled={saving} className="btn-primary sm:flex-1">
                    {saving ? "Saving…" : "Save changes"}
                  </button>
                  <button type="button" onClick={() => setEditing(false)} className="btn-outline sm:flex-1">
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

const InfoRow = ({ icon, label, value }) => (
  <div className="flex items-center gap-4 rounded-xl bg-stone-50 p-4">
    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-lg text-brand-600 shadow-sm">
      {icon}
    </span>
    <div className="min-w-0">
      <p className="text-xs text-stone-500">{label}</p>
      <p className="truncate font-semibold">{value}</p>
    </div>
  </div>
);

export default MyProfile;
