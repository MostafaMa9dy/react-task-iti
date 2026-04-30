import { Outlet } from "react-router";

export default function About() {
  return (
    <div className="flex justify-center p-8 max-w-4xl mx-auto">
      <div className="w-full border rounded-xl p-6 bg-base-100 shadow-sm min-h-[300px]">
        <Outlet />
      </div>
    </div>
  );
}


