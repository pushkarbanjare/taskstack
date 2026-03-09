"use cliet";

export default function ClientPage() {
  return (
    <main className="min-h-screen flex flex-col items-center pt-20, px-4">
      <h1 className="text-4xl font-bold mb-10">TaskStack</h1>

      <div className="w-full max-w-xl">
        <div className="flex gap-3 mb-6">
          <input
            type="text"
            placeholder="Enter a task"
            className="flex-1 px-4 py-2 rounded-md bg-neutral-800 border border-neutral-700"
          />

          <button className="px-4 py-2 bg-blue-600 rounded-md hover:bg-blue-700">
            Add
          </button>
        </div>

        <div className="bg-neutral-800 rounded-md p-4 h-72 overflow-y-auto border border-neutral-700">
          <div className="flex justify-between py-2 border-b border-neutral-700">
            <span>Simple Task</span>

            <div className="flex gap-3">
              <button className="text-blue-400">Edit</button>
              <button className="text-red-400">Delete</button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
