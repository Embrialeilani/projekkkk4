import Sidebar from "../components/sidebar";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <Sidebar title="">
      <div className="min-h-screen bg-white flex flex-col">
        <main className="flex-grow">
          <div className="container mx-auto px-4 py-12">
            <div className="flex flex-col lg:flex-row items-center gap-12 max-w-6xl mx-auto">
              
              <div className="lg:w-1/2 space-y-8">
                <div>
                  <h1 className="text-4xl md:text-5xl lg:text-5xl font-bold text-gray-900 leading-tight">
                    Discover the <br /> Worlds
                    <span className="bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent"> Hidden </span> <br />
                    <span className="text-4xl md:text-5xl lg:text-5xl font-bold text-gray-900 leading-tight"> Wonders</span>
                  </h1>
                  
                  <div className="mt-3 space-y-2">
                    <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
                      Didirikan pada tahun 2010 oleh sekelompok jurnalis lingkungan, kami telah tumbuh menjadi sumber terpercaya bagi masyarakat, pemerintah, dan organisasi lingkungan dalam memahami tantangan dan solusi pelestarian alam Indonesia.
                    </p>
                    
                    <div className="flex flex-col sm:flex-row gap-4 pt-1">
                      <Link 
                        href="/profil"
                        className="text-center mt-12 bg-blue-800 text-white hover:bg-gray-700 px-8 py-3 rounded-full transition-colors font-semibold">
                          Muat Lebih Banyak
                      </Link>
                      
                      <Link 
                        href="/berita"
                        className="text-center mt-12 bg-blue-800 text-white hover:bg-gray-700 px-8 py-3 rounded-full transition-colors font-semibold">
                          Lihat Berita
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:w-1/2">
                <div className="relative">
                  <div className="w-full h-96 lg:h-[500px] rounded-2xl shadow-2xl overflow-hidden">
                    <Image 
                      src="/img/bromo mountain.jpeg" 
                      alt="Beautiful Nature Landscape"
                      width={600}
                      height={500}
                      className="w-full h-full object-cover"
                    />
                  </div>
                
                  <div className="absolute -top-4 -right-4 w-24 h-24 bg-yellow-400 rounded-full opacity-20"></div>
                  <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-green-400 rounded-full opacity-20"></div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </Sidebar> 
  );
}