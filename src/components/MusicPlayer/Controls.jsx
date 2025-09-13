import { Play, Plus, MoreHorizontal } from "lucide-react";

export default function Controls() {
  return (
    <div className="w-[100%] lg:w-1/2 flex items-center gap-4 px-8 py-4">
      <button className="bg-green-500 rounded-full p-4">
        <Play className="w-6 h-6 text-black" />
      </button>
      <button className="p-2 hover:text-gray-300">
        <Plus />
      </button>
      <button className="p-2 hover:text-gray-300">
        <MoreHorizontal />
      </button>
    </div>
  );
}
