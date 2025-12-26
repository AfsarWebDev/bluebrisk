import { assets } from '../assets/assets'

const data = [
  {
    icon: assets.exchange_icon,
    title: 'Easy Exchange',
    desc: 'Quick and hassle-free exchanges to ensure the perfect fit.'
  },
  {
    icon: assets.quality_icon,
    title: '7-Day Returns',
    desc: 'Enjoy a smooth 7-day return on eligible products.'
  },
  {
    icon: assets.support_img,
    title: '24/7 Support',
    desc: 'We’re always here to help—anytime you need us.'
  }
]

const OurPolicy = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 py-16">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
        {data.map(({ icon, title, desc }) => (
          <div
            key={title}
            className="
              group p-7 rounded-2xl bg-white
              shadow-sm
              transition-all duration-300 ease-out
              hover:-translate-y-2 hover:scale-[1.02]
              hover:shadow-xl
              hover:bg-gray-50
            "
          >
            <img
              src={icon}
              alt={title}
              className="
                w-12 mx-auto mb-4
                transition-transform duration-300
                group-hover:scale-110
              "
            />
            <p className="font-semibold text-gray-800 mb-1">
              {title}
            </p>
            <p className="text-sm text-gray-500">
              {desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default OurPolicy
