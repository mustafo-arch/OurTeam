import mustafo from "../assets/Mustafo.jpg"
import sardoo from "../assets/Sardoo.png"
import azic from "../assets/Azic.png"
import { GitHub, Instagram, Telegram } from "@mui/icons-material"

const ContHero = () => {
  return (
    <div>
        <h1 className='text-center text-5xl font-semibold text-indigo-100 pt-15'>Contact <span className='text-blue-600 font-light'>US</span></h1>
        <p className="text-center mt-7 text-xl text-gray-400">Biz bilan doimiy mulaqotda bo'ling va biz bilan bo'layotgan <br /> yangiliklardan xabardor bo'ling!</p>

        <div className="flex m-auto mt-30 justify-evenly w-[80%]">
            <div className="w-100 shadow-[0px_4px_14px_#227fcb] py-15 rounded-2xl">
                <img className='w-20 h-20 m-auto rounded-full' src={azic} alt="" />
                <div>
                    <h1 className="text-center text-gray-300 text-3xl mt-5">Azic-rello</h1>
                    <ul className="m-auto grid w-[50%] mt-5">
                        <a href="https://t.me/Az1c_rello" target="_blank" className="mt-8 text-xl flex items-center gap-3 text-blue-400"><Telegram className="text-gray-300"/> <h1 className="border-b border-b-blue-500">@Azic-rello</h1></a>
                        <a href="https://www.instagram.com/azic_rello" className="mt-8 text-xl flex items-center gap-3 text-blue-400"><Instagram className="text-gray-300"/><h1 className="border-b border-b-blue-500">azic_rello</h1></a>
                        <a href="https://github.com/Azic-rello" className="mt-8 text-xl flex items-center gap-3 text-blue-400"><GitHub className="text-gray-300"/><h1 className="border-b border-b-blue-500">Azic-rello</h1></a>
                    </ul>
                </div>
            </div>
            <div className="w-100 shadow-[0px_4px_14px_#227fcb] py-15 rounded-2xl">
                <img className='w-20 h-20 m-auto rounded-full' src={sardoo} alt="" />
                <div>
                    <h1 className="text-center text-gray-300 text-3xl mt-5">Sardoo</h1>
                    <ul className="m-auto grid w-[50%] mt-5">
                        <a href="https://t.me/zucerbeg" target="_blank" className="mt-8 text-xl flex items-center gap-3 text-blue-400"><Telegram className="text-gray-300"/> <h1 className="border-b border-b-blue-500">@Sardoo</h1></a>
                        <a href="https://www.instagram.com/srd.lw" className="mt-8 text-xl flex items-center gap-3 text-blue-400"><Instagram className="text-gray-300"/><h1 className="border-b border-b-blue-500">Sardoor || Codes</h1></a>
                        <a href="https://github.com/belford-lw" className="mt-8 text-xl flex items-center gap-3 text-blue-400"><GitHub className="text-gray-300"/><h1 className="border-b border-b-blue-500">Belford-lw</h1></a>
                    </ul>
                </div>
            </div>
            <div className="w-100 shadow-[0px_4px_14px_#227fcb] py-15 rounded-2xl">
                <img className='w-20 h-20 m-auto rounded-full' src={mustafo} alt="" />
                <div>
                    <h1 className="text-center text-gray-300 text-3xl mt-5">Azic-rello</h1>
                    <ul className="m-auto grid w-[50%] mt-5">
                        <a href="https://t.me/mustafo_1119" target="_blank" className="mt-8 text-xl flex items-center gap-3 text-blue-400"><Telegram className="text-gray-300"/> <h1 className="border-b border-b-blue-500">@mustafo</h1></a>
                        <a href="https://www.instagram.com/mustafos1119" className="mt-8 text-xl flex items-center gap-3 text-blue-400"><Instagram className="text-gray-300"/><h1 className="border-b border-b-blue-500">mustafoS1119</h1></a>
                        <a href="https://github.com/mustafo-arch" className="mt-8 text-xl flex items-center gap-3 text-blue-400"><GitHub className="text-gray-300"/><h1 className="border-b border-b-blue-500">mustafo-arch</h1></a>
                    </ul>
                </div>
            </div>
            
        </div>
    </div>
  )
}

export default ContHero