import foto from '../assets/foto-perfil.jpeg'

export const Hub = () => {
    return(
        <div className='flex justify-center items-center flex-col gap-5'>

            <div className='flex justify-center'>
                <img src={foto} alt="Foto de perfil" className='rounded-full max-w-[30%] m-5' />
            </div>

            <div>
                    <h1 className='w-[50%]text-center font-bebas text-2xl'>Ana • Dev & Designer</h1>
            </div>

            <div>
                <p className='font-bebas text-1xl'>✨ Crio sites que vendem ✨</p>
            </div>

            <a href="https://anateixeiradev.vercel.app/" target='blank' className='flex justify-center bg-amber-100 w-[30%] rounded-sm p-2 shadow-[10px_10px_1px_rgba(0,0,0,0.5)] hover:bg-lime-300 transition-colors duration-300'>Ver portifólio</a>

            <a href="https://www.instagram.com/devcarolteixeira/ " target='_blank' className='flex justify-center bg-amber-100 w-[30%] rounded-sm p-2 shadow-[10px_10px_1px_rgba(0,0,0,0.5)] hover:bg-lime-300 transition-colors duration-300'>Instagram</a>
        </div>
    )
}

