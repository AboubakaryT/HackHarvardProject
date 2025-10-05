import Image from "next/image";
export default function NavBar(){
    return(
      <header className="bg-blue-500 h-15 w-full text-2xl flex items-center shadow-2xs text-white">
        <div className="pl-30 pt-3 flex gap-10 decoration-none ">
        <ul><a href="">Home</a></ul>
        <ul><a></a>About</ul>
        </div>

      </header>
    );
}