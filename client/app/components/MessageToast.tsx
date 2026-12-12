"use client";

type MessageToastProps = {
  message: { type: "success" | "error"; text: string } | null;
};

export default function MessageToast({ message }: MessageToastProps) {
  if (!message) return null;
  return (
    <div className={`mb-4 p-3 rounded text-sm ${message.type === "success" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
      {message.text}
    </div>
  );
}