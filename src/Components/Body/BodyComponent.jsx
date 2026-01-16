import { Sidebar } from "./Sidebar";
import { Timeline } from "./Timeline";
export function Body() {
  return (
    <div className="grid md:grid-cols-3 gap-[2rem] text-whitemt-6 mx-12">
      <aside className="bg-gray-800 rounded-2xl hidden md:flex justify-center items-start hover:scale-105 transition-transform duration-300">
        <Sidebar />
      </aside>

      <main className="bg-blue-700 col-span-2 pl-8 flex justify-center items-center">
        <Timeline />
      </main>
    </div>
  );
}
