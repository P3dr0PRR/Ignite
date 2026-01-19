import { ProfileComponent } from "./ProfileComponent";
import { Timeline } from "./TimelineComponent";
export function Body({ role }) {
  return (
    <div className="grid md:grid-cols-3 gap-[2rem] text-whitemt-6 mx-12 items-start">
      <aside className="bg-gray-800 rounded-2xl hidden md:flex justify-center items-start h-fit hover:scale-105 transition-transform duration-300">
        <ProfileComponent role={role} />
      </aside>

      <main className="bg-gray-800 col-span-2 p-4 rounded-xl">
        <Timeline role={role} />
      </main>
    </div>
  );
}
