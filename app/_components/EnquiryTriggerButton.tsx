"use client";

import { MessageSquareText } from "lucide-react";
import { useEnquiryModal } from "./EnquiryProvider";

export default function EnquiryTriggerButton({
  label = "Start Growing Now",
  className = "",
}: {
  label?: string;
  className?: string;
}) {
  const { openEnquiry } = useEnquiryModal();

  return (
    <button
      type="button"
      onClick={openEnquiry}
      className={
        className ||
        "inline-flex items-center gap-2 rounded-full bg-[#eb0205] px-8 py-4 text-[17px] font-bold text-white shadow-[0_10px_24px_rgba(235,2,5,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#c90204]"
      }
    >
      {label}
      <MessageSquareText size={18} />
    </button>
  );
}
