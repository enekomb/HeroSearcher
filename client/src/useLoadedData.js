import { useCallback, useEffect, useState } from "react";

/** Loads data with `load` (memoised) and again each time it changes or `reload()` is called. */
export default function useLoadedData(load) {
  const [state, setState] = useState({ data: null, error: null });
  const [version, setVersion] = useState(0);
  const reload = useCallback(() => setVersion((current) => current + 1), []);

  useEffect(() => {
    let isCurrent = true;
    load().then(
      (data) => isCurrent && setState({ data, error: null }),
      (error) => isCurrent && setState((previous) => ({ ...previous, error })),
    );
    return () => {
      isCurrent = false;
    };
  }, [load, version]);

  return { ...state, reload };
}
