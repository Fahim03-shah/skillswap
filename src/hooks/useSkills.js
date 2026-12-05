import { useEffect, useState } from "react";

// Fetches the skill listing JSON from /public/skills.json
const useSkills = () => {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;
    fetch("/skills.json")
      .then((res) => {
        if (!res.ok) throw new Error("Could not load skills");
        return res.json();
      })
      .then((data) => active && setSkills(data))
      .catch((err) => active && setError(err.message))
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, []);

  return { skills, loading, error };
};

export default useSkills;
