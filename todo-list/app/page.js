import Link from "next/link";
export default function Home() {
  return (
    <div className=" p-2 rounded-md shadow-md shadow-blue-300 bg-purple-200 mt-10 flex flex-col gap-y-5 items-center ">
      <h1 className="text-4xl text-center text-emerald-500 font-bold">
        Todo-List
      </h1>
      <Link
        href="/todo"
        className="p-2 font-semibold inline-block rounded-lg bg-blue-500 text-white active:scale-95 duration-200"
      >
        Go Todo-List
      </Link>
      
    </div>
  );
}
