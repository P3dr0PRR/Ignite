import { Timeline } from "./Timeline";
export function Body() {
  return (
    <div className="grid md:grid-cols-2 text-white bg-red-500 mt-6 mx-12">
      <aside className="bg-lime-700 hidden md:flex justify-center items-center ">
        Sidebar
      </aside>

      <main className="bg-blue-700 pl-8 flex justify-center items-center md:pt-[20%] ">
        <Timeline />
      </main>
    </div>
  );
}
