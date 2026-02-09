import React from 'react'
import { HiCodeBracket } from "react-icons/hi2";
import { HiServer, HiCalculator, HiOfficeBuilding  } from 'react-icons/hi';
import { AiFillCamera } from 'react-icons/ai';

const Jurusan = () => {
  return (
    <>
    <div id="Jurusan" className="bg-white px-20 py-5">
        <div className="grid grid-rows-2 bg-[#9c0908] text-white rounded-2xl p-2">
            <div className="grid grid-cols-3 gap-4">
                <div className="col-span-1 flex flex-col items-center text-center p-4">
                    <AiFillCamera className="text-5xl mb-3"/>
                    <p className='font-bold text-xl mb-2'>DKV</p>
                    <p>Mengasah kreativitas dalam desain grafis, fotografi, dan videografi untuk menghasilkan kreator konten profesional di industri kreatif.</p>
                </div>
                <div className="col-span-1 flex flex-col items-center text-center p-4">
                    <HiServer className="text-5xl mb-3"/>
                    <p className='font-bold text-xl mb-2'>TJKT</p>
                    <p>Mencetak ahli jaringan yang kompeten dalam instalasi internet, keamanan siber, serta pemeliharaan infrastruktur IT dan cloud.</p>
                </div>
                <div className="col-span-1 flex flex-col items-center text-center p-4">
                    <HiCodeBracket className="text-5xl mb-3"/>
                    <p className='font-bold text-xl mb-2'>PPLG</p>
                    <p>Fokus pada penguasaan koding, pembuatan aplikasi web/mobile, dan pengembangan gim untuk mencetak developer muda yang adaptif.</p>
                </div>
            </div>
            <div className="grid grid-cols-6 gap-4">
                <div className="col-span-2 col-start-2 flex flex-col items-center text-center p-4">
                    <HiCalculator className="text-5xl mb-3"/>
                    <p className='font-bold text-xl mb-2'>AK</p>
                    <p>Membekali siswa dengan keahlian pengelolaan laporan keuangan digital, perpajakan, dan perbankan yang teliti serta berintegritas.</p>
                </div>
                <div className="col-span-2 col-start-4 flex flex-col items-center text-center p-4">
                    <HiOfficeBuilding className="text-5xl mb-3"/>
                    <p className='font-bold text-xl mb-2'>MPLB</p>
                    <p>Melatih keterampilan manajemen kantor modern, korespondensi digital, dan layanan bisnis prima untuk tenaga administrasi profesional.</p>
                </div>
            </div>
        </div>
    </div>
    </>
  )
}

export default Jurusan