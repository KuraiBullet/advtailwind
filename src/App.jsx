import "./App.css";
import nawng from './assets/Hello.jpg';

function App() {
  return (
    <div className="min-h-screen bg-[#0a0f1a] flex items-center justify-center p-6">
      <div className="w-full max-w-3xl bg-[#0f1624] rounded-3xl shadow-[0_0_25px_#00eaff55]
                      p-10 flex flex-col items-center md:flex-row gap-10 border border-[#1b2738]">


        <img
          src={nawng}
          alt="Profile"
          className="w-32 h-32 md:w-40 md:h-40 lg:w-48 lg:h-48 object-cover rounded-full border-4 border-[#00eaff] shadow-[0_0_15px_#00eaffaa]"
        />


        <div className="flex-1 text-center md:text-left flex flex-col items-center md:items-start">

          <h1 className="text-3xl md:text-4xl font-extrabold text-[#00eaff] tracking-wide drop-shadow-[0_0_5px_#00eaff]">
            Jillo Rafael Alpasin
          </h1>

          <p className="mt-2 text-gray-300 md:text-lg">
            Gamer • IT Student • Music Lover
          </p>

          <div className="mt-6 flex flex-wrap justify-center md:justify-start gap-4">

            <a
              href="https://facebook.com/jillorafael"
              target="_blank"
              className="flex flex-col items-center gap-1 w-20 py-3 bg-[#111b2c] rounded-xl border border-[#22303f]
                         hover:border-[#00eaff] hover:bg-[#00eaff33] text-gray-300 hover:text-white
                         transition-all duration-300 transform hover:-translate-y-1"
            >
              <img src="https://cdn-icons-png.flaticon.com/512/733/733547.png" className="w-6 h-6" />
              <span className="text-xs font-medium">Facebook</span>
            </a>


            <a
              href="https://codechum.com/"
              target="_blank"
              className="flex flex-col items-center gap-1 w-20 py-3 bg-[#111b2c] rounded-xl border border-[#22303f]
                         hover:border-[#9b4dff] hover:bg-[#9b4dff33] text-gray-300 hover:text-white
                         transition-all duration-300 transform hover:-translate-y-1"
            >
              <img src="https://codechum.com/favicon.png" className="w-6 h-6" />
              <span className="text-xs font-medium">Codechum</span>
            </a>


            <a
              href="https://www.youtube.com/watch?v=FKwVFWwA_x8&list=RDFKwVFWwA_x8&start_radio=1"
              target="_blank"
              className="flex flex-col items-center gap-1 w-20 py-3 bg-[#111b2c] rounded-xl border border-[#22303f]
                         hover:border-[#ff004c] hover:bg-[#ff004c33] text-gray-300 hover:text-white
                         transition-all duration-300 transform hover:-translate-y-1"
            >
              <img src="https://cdn-icons-png.flaticon.com/512/174/174883.png" className="w-6 h-6" />
              <span className="text-xs font-medium">YouTube = invisible</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
