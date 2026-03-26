"use client";

import { CircularProgressbar } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

export default function CircularProgress({
  percentage,
}: {
  percentage: number;
}) {
  const primaryColor = "#15A25E";

  return (
    <CircularProgressbar
      className="text-primary size-52 my-10"
      value={percentage}
      styles={{
        // Customize the path progress bar
        path: {
          stroke: primaryColor,
          strokeLinecap: "round",
          transition: "stroke-dashoffset 0.5s ease 0s", // smooth transition
        },
        // customize the trail (background) of the progress bar
        trail: {
          stroke: "var(--muted)", // theme-aware trail color for light/dark modes
        },
        // customize the text inside the progress bar
        text: { fill: primaryColor, fontSize: "16px" },
      }}
      text={`${percentage}%`}
    />
  );
}
