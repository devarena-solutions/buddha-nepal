import {
  useLocation,
  LocationKey,
  DEFAULT_LOCATION,
} from "@/context/LocationContext";
import { ChangeEvent } from "react";

export default function LocationSelect({ className = "", onChange }: { className?: string; onChange?: () => void }) {
  const { location, setLocation, locations } = useLocation();

  const handleChange = (e: ChangeEvent<HTMLSelectElement>) => {
    setLocation(e.target.value as LocationKey);
    if (onChange) {
      onChange();
    }
  };

  return (
    <select
      className={className}
      value={location ?? DEFAULT_LOCATION}
      onChange={handleChange}
    >
      {!location && (
        <option value="" disabled>
          Select Location
        </option>
      )}
      {Object.entries(locations)
        .filter(([, info]) => info.isActive)
        .map(([key, info]) => (
          <option key={key} value={key}>
            {info.shortName}
          </option>
        ))}
    </select>
  );
}
