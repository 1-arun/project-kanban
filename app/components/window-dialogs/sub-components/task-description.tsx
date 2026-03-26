import { Textarea } from "@/components/ui/textarea";
import { FaCircleExclamation } from "react-icons/fa6";
import { ChangeEvent } from "react";

export default function TaskDescription({
  value,
  onChange,
}: {
  value?: string;
  onChange?: (value: string) => void;
}) {
  const textCounter = value ?? "";

  const handleTextChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    const textInput = e.target.value;

    if (textInput.length <= 50) {
      onChange?.(textInput);
    }
  };

  return (
    <div className="flex flex-col gap-2 mt-4">
      {/* Label */}
      <label className="opacity-75 text-sm font-medium">Task Description</label>
      {/* Textarea */}
      <Textarea
        className="resize-none"
        placeholder="Write a description for your task..."
        value={textCounter}
        onChange={handleTextChange}
      />
      {/* Error message */}
      <div className="flex justify-between items-center">
        {/* Exclamation Icon */}
        <FaCircleExclamation />
        {/* Error label */}
        <p>This is an Error</p>
      </div>
      <p className="text-[12px] text-gray-500">
        {textCounter.length}/50 characters
      </p>
    </div>
  );
}
