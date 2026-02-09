import React from 'react'

const AboutUs = () => {
  return (
    <>
    <div id="AboutUs" className="grid grid-cols-2 bg-white px-20 h-auto py-5">
        <div className='bg-[#9c0908] p-5 text-white rounded-l-2xl'>
            <p className='font-bold text-4xl'>Tentang Letris Indonesia 2</p>
            <p className='text-lg text-justify pt-5'>SMK Letris Indonesia 2 hadir sebagai pilihan pendidikan kejuruan terbaik yang berlokasi strategis di jantung Pamulang, Tangerang Selatan. Kami tidak hanya fokus pada teori, tetapi memiliki komitmen kuat untuk menempa setiap siswa menjadi lulusan yang kompeten, berkarakter, dan benar-benar siap terjun ke dunia industri maupun usaha. <br /><br />
            Berdiri sejak tahun 2013 di bawah naungan Yayasan Leo Sutrisno, kami telah tumbuh pesat selama lebih dari satu dekade. Saat ini, kami bangga menjadi pusat pendidikan kejuruan modern yang mengintegrasikan bidang teknologi & bisnis dalam satu lingkungan belajar yang inspiratif demi mendukung masa depan gemilang seluruh anak didik kami.</p>
        </div>
        <div className='bg-[#9c0908] flex items-center justify-center rounded-r-2xl'>
          <iframe
            width="560"
            height="315"
            src="https://www.youtube.com/embed/CMchugFHO64"
            title="YouTube video player"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
    </div>
    </>
  )
}

export default AboutUs