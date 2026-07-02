import Navbar from './components/Navbar';
import HeroBanner from './components/HeroBanner';
import SectionTitle from './components/SectionTitle';
import PlantCard from './components/PlantCard';
import TestimonialCard from './components/TestimonialCard';
import Footer from './components/Footer';
import Image from 'next/image';

const topSellingPlants = [
  {
    id: 'top-1',
    name: 'Aglaonema plant',
    price: '300',
    description: 'The Aglaonema plant, commonly known as Chinese Evergreen known for its attractive foliage and ease of care',
    image: '/aglaonema.png',
  },
  {
    id: 'top-2',
    name: 'Plantain Lilies',
    price: '380',
    description: 'Hostas are primarily grown for their lush, decorative leaves, which come in a wide variety of shapes, sizes,',
    image: '/plantain_lilies.png',
  },
  {
    id: 'top-3',
    name: 'Cactus',
    price: '259',
    description: 'It is known for their ability to thrive in arid environments',
    image: '/cactus.png',
  },
  {
    id: 'top-4',
    name: 'Swiss cheese Plant',
    price: '400',
    description: 'It is a popular tropical houseplant known for its distinctive, perforated leaves',
    image: '/swiss_cheese.png',
  },
  {
    id: 'top-5',
    name: 'Sansevieria plant',
    price: '450',
    description: 'It is a popular indoor plant admired for its striking appearance and low-maintenance nature.',
    image: '/sansevieria.png',
  },
  {
    id: 'top-6',
    name: 'Agave plant',
    price: '359',
    description: 'The Agave plant is a genus of succulent plants known for their striking rosette of thick, fleshy leaves and architectural forms.',
    image: '/agave.png',
  },
];

const testimonials = [
  {
    id: 'review-1',
    name: 'Shelly Russel',
    review: 'Just got my hands on some absolutely awesome plants, and I couldn\'t be happier!',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
  },
  {
    id: 'review-2',
    name: 'Lula Rolfson',
    review: 'Each one has its own unique charm and personality, and they\'ve already started brightening up my space. The vibrant colors and fresh greenery make such a huge difference in my home.',
    rating: 3,
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop',
  },
  {
    id: 'review-3',
    name: 'Carol Huels',
    review: 'It\'s like bringing a little piece of nature indoors. Definitely worth the investment—my plant collection has never looked better!',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    avatarStyle: 'square',
  },
];

export default function Home() {
  return (
    <main className="bg-[#112316] min-h-screen text-white overflow-hidden">
      <Navbar />

      {/* Hero and Trendy Plants Combined Background Wrapper */}
      <div className="relative w-full overflow-hidden">
        {/* Background gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#112316]/50 via-transparent to-[#112316] z-0 pointer-events-none" />

        {/* Background plant image */}
        <div className="absolute inset-0 w-full h-full z-0">
          <Image
            src="/hero-bush.png"
            alt="Potted topiary bush"
            fill
            className="object-cover opacity-100"
            priority
            sizes="100vw"
          />
        </div>

        {/* Hero Section Content */}
        <HeroBanner />

        {/* Our Trendy plants Section */}
        <section className="relative z-10 py-16 px-8 md:px-16 lg:px-24 xl:px-32 pb-28" id="trendy-plants">
          <SectionTitle title="Our Trendy plants" />
        
        <div className="flex flex-col gap-14 mt-16 max-w-6xl mx-auto">
          {/* Card 1: Image Left (overflowing), Content Right */}
          <div className="group relative w-full">
            {/* The glass card - offset to the right to make room for the protruding plant */}
            <div className="bg-white/10 backdrop-blur-[40px] border border-white/30 rounded-[40px] p-10 lg:p-12 ml-[120px] flex flex-col md:flex-row items-center gap-10 lg:gap-16 hover:bg-white/15 transition-all duration-300 shadow-2xl relative overflow-visible">
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none rounded-[40px]" />
              
              {/* Spacer for the protruding plant area */}
              <div className="w-[180px] lg:w-[220px] flex-shrink-0 hidden md:block" />
              
              <div className="flex flex-col text-left flex-grow relative z-10">
                <h3 className="text-2xl lg:text-3xl font-bold mb-4 leading-tight">For Your Desks Decorations</h3>
                <p className="text-white/60 text-base leading-relaxed mb-8 font-light">
                  &ldquo;I recently added a beautiful desk decoration plant to my workspace, and it has made such a positive difference!&rdquo;
                </p>
                <div className="flex items-center justify-between mt-auto">
                  <span className="text-white text-2xl font-bold">Rs. 599/-</span>
                  <div className="flex items-center gap-4">
                    <button className="bg-transparent hover:bg-white/10 border border-white/30 text-white font-semibold text-sm px-8 py-3 rounded-full transition-all active:scale-95 duration-200 cursor-pointer">
                      Explore
                    </button>
                    <button className="w-12 h-12 border border-white/30 hover:bg-white/10 rounded-xl flex items-center justify-center text-white transition-all active:scale-95 duration-200 cursor-pointer">
                      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Plant image - absolutely positioned to protrude out of the card */}
            <div className="absolute -top-16 -left-8 w-[340px] h-[340px] lg:w-[400px] lg:h-[400px] z-20 pointer-events-none transition-transform duration-500 group-hover:scale-105">
              <Image
                src="/plantain_lilies.png"
                alt="Plantain Lilies"
                width={400}
                height={400}
                className="object-contain w-full h-full drop-shadow-2xl"
              />
            </div>
          </div>

          {/* Card 2: Content Left, Image Right (overflowing) */}
          <div className="group relative w-full">
            {/* The glass card - offset to the left to make room for the protruding plant */}
            <div className="bg-white/10 backdrop-blur-[40px] border border-white/30 rounded-[40px] p-10 lg:p-12 mr-[120px] flex flex-col md:flex-row items-center gap-10 lg:gap-16 hover:bg-white/15 transition-all duration-300 shadow-2xl relative overflow-visible">
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none rounded-[40px]" />
              
              <div className="flex flex-col text-left flex-grow relative z-10">
                <h3 className="text-2xl lg:text-3xl font-bold mb-4 leading-tight">For Your Desks Decorations</h3>
                <p className="text-white/60 text-base leading-relaxed mb-8 font-light">
                  &ldquo;The greenery adds a touch of nature and serenity to my desk, making it feel more inviting and calming&rdquo;
                </p>
                <div className="flex items-center justify-between mt-auto">
                  <span className="text-white text-2xl font-bold">Rs. 399/-</span>
                  <div className="flex items-center gap-4">
                    <button className="bg-transparent hover:bg-white/10 border border-white/30 text-white font-semibold text-sm px-8 py-3 rounded-full transition-all active:scale-95 duration-200 cursor-pointer">
                      Explore
                    </button>
                    <button className="w-12 h-12 border border-white/30 hover:bg-white/10 rounded-xl flex items-center justify-center text-white transition-all active:scale-95 duration-200 cursor-pointer">
                      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
              
              {/* Spacer for the protruding plant area */}
              <div className="w-[180px] lg:w-[220px] flex-shrink-0 hidden md:block" />
            </div>
            
            {/* Plant image - absolutely positioned to protrude out of the card on the right */}
            <div className="absolute -top-16 -right-8 w-[340px] h-[340px] lg:w-[400px] lg:h-[400px] z-20 pointer-events-none transition-transform duration-500 group-hover:scale-105">
              <Image
                src="/succulent_mint.png"
                alt="Zebra Succulent"
                width={400}
                height={400}
                className="object-contain w-full h-full drop-shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>
      </div>

      {/* Our Top Selling Plants Section */}
      <section className="py-28 px-8 md:px-16 lg:px-24 xl:px-32 mt-8" id="top-selling">
        <SectionTitle title="Our Top Selling Plants" />
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-32 gap-x-12 mt-32">
          {topSellingPlants.map((plant) => (
            <PlantCard
              key={plant.id}
              id={plant.id}
              name={plant.name}
              price={plant.price}
              image={plant.image}
              description={plant.description}
            />
          ))}
        </div>
      </section>

      {/* Customer Review Section */}
      <section className="py-28 px-8 md:px-16 lg:px-24 xl:px-32 mt-12" id="reviews">
        <SectionTitle title="Customer Review" />
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-20 items-stretch">
          {testimonials.map((testimonial) => (
            <TestimonialCard
              key={testimonial.id}
              id={testimonial.id}
              name={testimonial.name}
              review={testimonial.review}
              rating={testimonial.rating}
              avatar={testimonial.avatar}
              avatarStyle={testimonial.avatarStyle}
            />
          ))}
        </div>
      </section>

      {/* Our Best o2 Section */}
      <section className="py-28 px-8 md:px-16 lg:px-24 xl:px-32 mb-20" id="o2-plants">
        <SectionTitle title="Our Best o2" />
        
        <div className="relative mt-28">
          {/* Card Container */}
          <div className="border border-white/20 rounded-[48px] bg-white/5 backdrop-blur-[40px] p-10 md:p-16 flex flex-col md:flex-row items-center gap-16 max-w-6xl mx-auto shadow-2xl relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
            
            {/* Left side: overlapping Aglaonema plant */}
            <div className="relative w-[360px] h-[360px] md:w-[460px] md:h-[460px] md:-ml-32 md:-my-20 flex-shrink-0 z-20 transition-transform duration-500 hover:scale-105">
              <Image
                src="/aglaonema.png"
                alt="Aglaonema plant in best o2"
                width={460}
                height={460}
                className="object-contain w-full h-full drop-shadow-2xl"
              />
            </div>
            
            {/* Right side: content */}
            <div className="flex flex-col text-left justify-center flex-grow relative z-10">
              <h3 className="text-3xl md:text-[36px] font-bold text-white mb-5 leading-snug">
                We Have Small And Best O2 Plants Collection&rsquo;s
              </h3>
              <p className="text-white/90 text-base md:text-lg leading-relaxed mb-6 font-light">
                Oxygen-producing plants, often referred to as &ldquo;O2 plants,&rdquo; are those that release oxygen into the atmosphere through the process of photosynthesis.
              </p>
              <p className="text-white/90 text-base md:text-lg leading-relaxed mb-12 font-light">
                Many plants can help filter out pollutants and toxins from the air, such as formaldehyde, benzene, and trichloroethylene. This makes the air cleaner and healthier to breathe.
              </p>
              
              {/* Explore Button & Page Indicators */}
              <div className="flex items-center justify-between w-full mt-auto">
                <button className="border border-white/30 hover:border-white text-white font-semibold text-base px-10 py-4 rounded-2xl transition-all hover:bg-white/10 active:scale-95 duration-200 cursor-pointer">
                  Explore
                </button>
                <div className="flex items-center gap-6 text-white/90 font-medium text-base">
                  <span className="hover:text-green-300 transition-colors cursor-pointer text-xl">&lt;</span>
                  <span className="tracking-wide">01/04</span>
                  <span className="hover:text-green-300 transition-colors cursor-pointer text-xl">&gt;</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Section Pagination Dots */}
          <div className="flex justify-center items-center gap-3 mt-14">
            <span className="w-10 h-0.5 bg-white rounded-full animate-pulse" />
            <span className="w-2 h-2 bg-white/30 rounded-full" />
            <span className="w-2 h-2 bg-white/30 rounded-full" />
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
