"use client";
import React from "react";
import { Globe2 } from "lucide-react";
import { Button } from "@/components/ui/button";

/**
 * A tiny UI shown while the AI generates the itinerary.
 * It matches the look/wording in your screenshot and keeps the
 * button disabled, but wires the onClick so you can enable it later.
 */
function FinalUi({ viewTrip }: any) {
  return (
    <div className="flex flex-col items-center justify-center mt-6 p-6 bg-white rounded-2xl border shadow-sm">
      <Globe2 className="text-primary text-4xl animate-bounce" />

      <h2 className="mt-3 text-lg font-semibold text-primary text-center">
        ✈️ Planning your dream trip...
      </h2>

      <p className="text-gray-500 text-sm text-center mt-1">
        Gathering best destinations, activities, and travel details for you.
      </p>

      <Button disabled onClick={viewTrip} className="mt-2 w-fit">
        View Trip
      </Button>

      {/* If you want a skeleton shimmer while loading, uncomment this block
      <div className="w-full mt-4 space-y-2">
        <div className="h-2 w-full bg-gray-200 rounded animate-pulse" />
        <div className="h-2 w-3/4 bg-gray-200 rounded animate-pulse" />
      </div>
      */}
    </div>
  );
}

export default FinalUi;
