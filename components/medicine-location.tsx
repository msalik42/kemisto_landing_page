"use client";
import {
  createContext,
  useContext,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { SearchLocation } from "@/lib/medicine-search";
type LocationState = {
  location: SearchLocation | null;
  locating: boolean;
  error: string;
  locate: () => Promise<boolean>;
  clear: () => void;
};
const Context = createContext<LocationState | null>(null);
export function MedicineLocationProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [location, setLocation] = useState<SearchLocation | null>(null),
    [locating, setLocating] = useState(false),
    [error, setError] = useState("");
  const sequence = useRef(0),
    pending = useRef(false);
  function clear() {
    sequence.current++;
    pending.current = false;
    setLocation(null);
    setLocating(false);
    setError("");
  }
  async function locate() {
    if (pending.current) return false;
    if (!window.isSecureContext || !navigator.geolocation) {
      setLocation(null);
      setError("Location is unavailable here. Enter your city instead.");
      return false;
    }
    const version = ++sequence.current;
    pending.current = true;
    setLocating(true);
    setError("");
    return new Promise<boolean>((resolve) => {
      try {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            if (version !== sequence.current) {
              resolve(false);
              return;
            }
            const { latitude, longitude } = position.coords;
            if (
              !Number.isFinite(latitude) ||
              !Number.isFinite(longitude) ||
              Math.abs(latitude) > 90 ||
              Math.abs(longitude) > 180
            ) {
              setLocation(null);
              setError(
                "Location is unavailable here. Enter your city instead.",
              );
              resolve(false);
            } else {
              setLocation({ latitude, longitude });
              resolve(true);
            }
            pending.current = false;
            setLocating(false);
          },
          (failure) => {
            if (version === sequence.current) {
              setLocation(null);
              setError(
                failure.code === 1
                  ? "Location permission was denied. Search by city instead."
                  : failure.code === 3
                    ? "Location timed out. Try again or enter your city."
                    : "Location is unavailable here. Enter your city instead.",
              );
              pending.current = false;
              setLocating(false);
            }
            resolve(false);
          },
          { enableHighAccuracy: false, timeout: 10000, maximumAge: 120000 },
        );
      } catch {
        setLocation(null);
        pending.current = false;
        setLocating(false);
        setError("Location is unavailable here. Enter your city instead.");
        resolve(false);
      }
    });
  }
  // Coordinates deliberately stay in memory: no URL, cookies or browser storage.
  return (
    <Context.Provider value={{ location, locating, error, locate, clear }}>
      {children}
    </Context.Provider>
  );
}
export function useMedicineLocation() {
  const value = useContext(Context);
  if (!value) throw new Error("Medicine location provider missing");
  return value;
}
