import { useFormContext } from "react-hook-form";
import clsx from "clsx";
import type { ColorInputProps } from "./ColorInput.types";
import type { UserDetailsFields } from "@/features/auth/components/types/auth.types";
import { getInitialsAvatarStyles } from "@/features/auth/components/Profile/ProfileAvatar/InitialsAvatar/InitialsAvatar.utils";

/**
 * Renders a color palette radio button and label
 */
export default function ColorInput({ value }: ColorInputProps) {
  // React Hook Form: context
  const { register } = useFormContext<UserDetailsFields>();

  return (
    <label
      className={clsx(
        "block w-7.5 h-7.5",
        "border-2 border-solid border-slate-300 rounded-full",
        "cursor-pointer",
        "peer-checked:inset-ring-4 peer-checked:ring-white",
        "peer-focus-visible:focus-ring peer-focus-visible:outline-offset-2",
        getInitialsAvatarStyles(value),
      )}
      htmlFor={`avatar-color-${value}`}
    >
      <span className="sr-only">{value}</span>

      <input
        className="sr-only peer"
        id={`avatar-color-${value}`}
        type="radio"
        value={value}
        {...register("initialsAvatarColor")}
      />
    </label>
  );
}
