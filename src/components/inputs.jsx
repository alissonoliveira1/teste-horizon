import { Field, Input, Label } from "@headlessui/react";
import clsx from "clsx";
import "../output.css";
export const InputsUi = ({
  label = "Name",
  value,
  onChange,
  placeholder = "",
}) => {
  return (
    <Field>
      <Label className="text-sm/6 font-medium text-gray-400">{label}</Label>
      <Input
        value={value === null ? "" : value}
        onChange={onChange}
        placeholder={placeholder}
        className={clsx(
          " block w-48 rounded-lg border-none bg-gray-700 px-3 py-1.5 text-sm/6 text-white",
          "focus:not-data-focus:outline-none data-focus:outline-2 data-focus:-outline-offset-2 data-focus:outline-white/25"
        )}
      />
    </Field>
  );
};
