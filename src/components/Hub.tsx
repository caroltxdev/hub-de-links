import foto from '../assets/foto-perfil.jpeg'

export const Hub = () => {
  return (
    <div className='flex justify-center items-center flex-col gap-5'>

      <div className='flex justify-center'>
        <img src={foto} alt="Foto de perfil" className='rounded-full max-w-[30%] m-5' />
      </div>

      <div>
        <h1 className='text-center font-bold font-bebas text-4xl flex flex-wrap justify-center items-baseline gap-x-2'>
        <span
            className="font-bebas tracking-wide inline-block bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent animate-gradient-shift"
            style={{ backgroundSize: "200% auto" }}
            >
        Carol Dev
        </span>

          <span
            className="text-purple-500 text-3xl"
            style={{ fontFamily: "'Caveat', cursive", fontWeight: 700 }}
          >
            & Designer
          </span>
        </h1>
      </div>

      <div>
        <p
        className="font-bebas text-xl inline-block bg-fuchsia-900 bg-clip-text text-transparent animate-shimmer"
        style={{ backgroundSize: "200% auto" }}
        >
  ✨ Crio sites que vendem ✨
</p>
      </div>

      <a
        href="https://anateixeiradev.vercel.app/"
        target='_blank'
        rel='noreferrer'
        className='flex justify-center bg-pink-700 hover:text-amber-950 text-amber-50 w-[75%] rounded-sm p-2 shadow-[10px_10px_1px_rgba(0,0,0,0.5)] hover:bg-purple-500 transition-colors duration-300'
      >
        Ver portfólio
      </a>

      <a
        href="https://www.instagram.com/devcarolteixeira/"
        target='_blank'
        rel='noreferrer'
        className='flex justify-center bg-pink-700 hover:text-amber-950 text-amber-50 w-[75%] rounded-sm p-2 shadow-[10px_10px_1px_rgba(0,0,0,0.5)] hover:bg-purple-500 transition-colors duration-300'
      >
        Instagram
      </a>

    </div>
  )
}