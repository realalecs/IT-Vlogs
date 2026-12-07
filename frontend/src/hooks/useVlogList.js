import { useCallback, useState } from "react";

/** A list of vlogs plus helpers to patch / remove one by id (keeps cards and modals in sync). */
export default function useVlogList(initial = []) {
  const [vlogs, setVlogs] = useState(initial);

  const patch = useCallback((id, changes) => {
    setVlogs((list) => list.map((v) => (v._id === id ? { ...v, ...changes } : v)));
  }, []);

  const remove = useCallback((id) => {
    setVlogs((list) => list.filter((v) => v._id !== id));
  }, []);

  return { vlogs, setVlogs, patch, remove };
}
