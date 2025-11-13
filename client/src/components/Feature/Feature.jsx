import Shipping from '../../assets/shipping.png'
import Return from '../../assets/return.png'
import Gift from '../../assets/gift.png'
import Contact from '../../assets/contact.png'


const Feature = () => {
  const features = [
    { img: Shipping, title: 'Free Shipping', description: 'Free worldwide shipping on all orders.'},
    { img: Return, title: '30 Days Return', description: 'No question return and easy refund in 14 days.'},
    { img: Gift, title: 'Gift Cards', description: 'Buy gift cards and use coupon codes easily.'},
    { img: Contact, title: 'Contact Us!', description: 'Keep in touch via email and support system.'}
  ]
  return (
    <section className='text-[#808080] mx-auto container py-15 w-full'>
      <div className='flex justify-center gap-8'>
        {features.map((item, index) => (
          <div key={index} className='grid place-items-center text-center gap-2'>
            <img src={item.img} alt={item.title} className='w-12 h-12 object-center' />
            <h2 className='text-xl text-black uppercase font-medium'>{item.title}</h2>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Feature