import Gallery1 from '../../assets/gallery1.jpeg'
import Gallery2 from '../../assets/gallery2.webp'
import Gallery3 from '../../assets/gallery3.webp'

const Gallery = () => {
  const gallery = [
    { img: Gallery1, text: 'Be Yourself!', reverse: true, },
    { img: Gallery2, text: 'This is the First Day of Your New Life', reverse: false, },
    { img: Gallery3, text: 'Just Do it!', reverse: true, },
  ];

  return (
    <section className='w-full py-20'>
      <div className='flex items-center gap-7 py-8 px-3 container mx-auto space-x-12'>
        {gallery.map((item, idx) => (
          <div key={idx} className='grid grid-cols-1 gap-3'>
            {item.reverse ? (
              <>
                <h2 className='text-4xl font-bold font-display'>{item.text}</h2>
                <img src={item.img} alt={item.text} className='object-center' />
              </>
            ) : (
              <>
                <img src={item.img} alt={item.text} className='object-center' />
                <h2 className='text-4xl font-bold font-display'>{item.text}</h2>
              </>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}

export default Gallery