import Image from "next/image";

export default function Home() {
  return (
<div className="font-mono">

<header className="bg-gray-950 text-white shadow-md">
  <div className="max-w-1xl mx-auto flex justify-between items-center p-6">
    <h1 className="text-2xl font-bold">My Portfolio</h1>
    <nav className="space-x-6 text-sm">
      <a href="#Home" className="hover:text-blue-400 transition duration-300">Home</a>
      <a href="#About" className="hover:text-blue-400 transition duration-300">About</a>
      <a href="#Contact" className="hover:text-blue-400 transition duration-300">Contact</a>
    </nav>
  </div>
</header>

<section id="Home" className="bg-slate-900 py-17">
  <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-20 px-0">
  
    <img src="Fotoku2.png" alt="My Photo" className="w-64 rounded-[100px] shadow-lg"></img>

    <div className="text-center md:text-left space-y-11">
      <h2 className="font-bold text-xl text-white">Hi, my name is</h2>
      <h1 className="text-4xl md:text-5xl font-bold text-blue-400">I Made Sukarta</h1>
      <p className="text-xs text-white">You can call me ato, and I design and develop things.</p>
    </div>

  </div>
</section>

<section id="About" className="bg-slate-900  py-16 px-10 text-white">
  <h2 className="text-base font-bold mb-5 ">About Me</h2>

  <div className="grid grid-cols-1 md:grid-cols-3 gap-5 ">

    <div className="bg-slate-800 p-6 rounded-xl transition duration-300 hover:-translate-y-1 hover:bg-slate-700">
      <h3 className="text-sm font-semibold mb-2">Projects</h3>
      <p className="text-xs" >Membuat Situs web CV pribadi yang menggunakan HTML & CSS</p>
    </div>

    <div className="bg-slate-800 p-6 rounded-xl transition duration-300 hover:-translate-y-1 hover:bg-slate-700">
      <h3 className="text-sm font-semibold mb-2">My Hobbies</h3>
      <p className="text-xs" >Bermain Basket</p>
    </div>

    <div className="bg-slate-800 p-6 rounded-xl transition duration-300 hover:-translate-y-1 hover:bg-slate-700">
      <h3 className="text-sm font-semibold mb-2">Learn??</h3>
      <p className="text-xs" >Primakara University</p>
    </div>

  </div>
</section>

<section id="Contact" className="bg-slate-900 py-16 px-10 text-white">
  <h2 className="text-base font-bold mb-5">Contact</h2>

  <div className="text-xs">
    <p className="mb-2">Instagram : m_ato</p>
    <p className="mb-2">Email : madeato17@email.com</p>
    <p className="mb-2">Phone : 0881038371097</p>
  </div>
</section>


<footer className="text-white text-xs text-center py-8 bg-slate-950">
  <p>© 2026 Made Sukarta Ganteng</p>
</footer>

</div>
  );
}