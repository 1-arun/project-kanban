import { Input } from "@/components/ui/input";
import { FaCircleExclamation } from "react-icons/fa6";

export default function TaskName({
  value,
  onChange,
}: {
  value?: string;
  onChange?: (value: string) => void;
}) {
  return (
    <div className="flex flex-col gap-2">
      {/* Label */}
      <label className="opacity-75 text-sm font-medium">Task Title</label>
      <Input
        className="h-11"
        placeholder="Arun Chauh...."
        value={value ?? ""}
        onChange={(event) => onChange?.(event.target.value)}
      />
      {/* Error message */}
      <div className="flex items-center gap-1 text-red-500 text-[12px]">
        {/* Exclamation Icon */}
        <FaCircleExclamation />
        {/* Error label */}
        <p>This is an Error</p>
      </div>
    </div>
  );
}
