"use client";
export default function AdSlot({ slot = "default" }: { slot?: string }) {
  return (
    <div className="my-6 bg-gray-900 border border-gray-800 rounded-lg p-4 flex items-center justify-center min-h-[100px] text-gray-600 text-xs">
      {/* Replace with real AdSense ins tag */}
      AD SLOT — {slot}
    </div>
  );
}
