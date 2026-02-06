import Azic from '../assets/AzicA.png'
import Sardoo from '../assets/SardooA.png'
import Mustafo from '../assets/MustafoA.png'

const Card = () => {
  return (
    <div className='flex w-[90%] m-auto justify-around mt-40 pb-50'>
        <div className='shadow-[0px_0px_100px_#227fcb] cursor-pointer bg-gray/30 border-2 rounded-xl'>
            <img className='cardimg' src={Azic} alt="" />
        </div>
        <div className='shadow-[0px_0px_100px_#6aff00] cursor-pointer border-2 rounded-xl'>
            <img className='cardimg' src={Sardoo} alt="" />
        </div>
        <div className='shadow-[0px_0px_100px_#227fcb] cursor-pointer border-2 rounded-xl'>
            <img className='cardimg' src={Mustafo} alt="" />
        </div>
    </div>
  )
}

export default Card