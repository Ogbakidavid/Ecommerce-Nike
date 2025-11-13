import Season1 from '../../assets/season4.jpg'
import Season2 from '../../assets/season3.jpg'

const Season = () => {
  return (
    <section className='text-white flex mb-12'>
      <div className=''>
        <img 
        src={Season1} 
        alt="shoe" 
        className='h-[500px] object-cover' 
        width={500}
        />
      </div>
      <div className='bg-black flex-1 flex flex-col justify-center items-center gap-4 px-1 text-center'>
        <h4 className='text-xl font-semibold uppercase tracking-wider'>WINTER NEW ARRIVALS</h4>
        <h2 className='text-[40px] capitalize font-semibold'>New Season</h2>
        <h1 className='text-[40px] capitalize font-semibold'>New Collections</h1>
        <button className='mt-4 bg-[#d3d3d3] text-black font-medium uppercase px-3 py-3 cursor-pointer hover:bg-[#abaaaa] transition-all duration-150 ease-linear tracking-wider'>
          CHOOSE YOUR STYLE
        </button>
      </div>
      <div className=''>
        <img 
        src={Season2} 
        alt="shoe" 
        width={500}
        className='object-cover h-[500px]' 
        />
      </div>
    </section>
  )
}

export default Season