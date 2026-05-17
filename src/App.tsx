import { useState } from 'react'

interface Dish {
  id: number;
  name: string;
  description: string;
  price: string;
  category: string;
}

const menuItems: Dish[] = [
  { id: 1, name: "Truffle Risotto", description: "Creamy arborio rice with wild mushrooms and black truffle oil.", price: "$24", category: "Mains" },
  { id: 2, name: "Seared Scallops", description: "Pan-seared scallops with pea purée and crispy pancetta.", price: "$18", category: "Appetizers" },
  { id: 3, name: "Grilled Ribeye", description: "400g grass-fed ribeye served with roasted root vegetables.", price: "$38", category: "Mains" },
  { id: 4, name: "Chocolate Fondant", description: "Warm chocolate cake with a molten center and vanilla bean gelato.", price: "$12", category: "Desserts" },
  { id: 5, name: "Burrata Salad", description: "Fresh burrata cheese with heirloom tomatoes and basil pesto.", price: "$16", category: "Appetizers" },
  { id: 6, name: "Pan-Roasted Salmon", description: "Atlantic salmon with asparagus and lemon butter sauce.", price: "$28", category: "Mains" },
];

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-stone-50 font-sans text-stone-900">
      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-stone-900/90 backdrop-blur-sm text-white py-4 px-6 md:px-12 flex justify-between items-center">
        <div className="text-2xl font-serif font-bold tracking-tighter">LUMIÈRE</div>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8 text-sm uppercase tracking-widest font-medium">
          <a href="#home" className="hover:text-amber-400 transition-colors">Home</a>
          <a href="#menu" className="hover:text-amber-400 transition-colors">Menu</a>
          <a href="#about" className="hover:text-amber-400 transition-colors">About</a>
          <a href="#contact" className="hover:text-amber-400 transition-colors">Contact</a>
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile Navigation Drawer */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-40 bg-stone-900 text-white flex flex-col items-center justify-center space-y-8 text-2xl font-serif md:hidden">
          <a href="#home" onClick={() => setIsMenuOpen(false)}>Home</a>
          <a href="#menu" onClick={() => setIsMenuOpen(false)}>Menu</a>
          <a href="#about" onClick={() => setIsMenuOpen(false)}>About</a>
          <a href="#contact" onClick={() => setIsMenuOpen(false)}>Contact</a>
        </div>
      )}

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center text-center px-6">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/50 z-10"></div>
          <img
            src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=2070"
            className="w-full h-full object-cover"
            alt="Restaurant Atmosphere"
          />
        </div>

        <div className="relative z-20 max-w-3xl">
          <h1 className="text-5xl md:text-7xl font-serif text-white mb-6 leading-tight">Exquisite Dining for the Discerning Palate</h1>
          <p className="text-stone-200 text-lg md:text-xl mb-10 font-light">Experience the perfect harmony of seasonal ingredients and culinary mastery.</p>
          <a href="#menu" className="inline-block bg-amber-500 hover:bg-amber-600 text-white px-10 py-4 text-sm uppercase tracking-widest font-bold transition-colors">
            View Menu
          </a>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-24 px-6 md:px-12 max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif mb-4">Our Menu</h2>
          <div className="w-20 h-1 bg-amber-500 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-x-16 gap-y-12">
          {menuItems.map((item) => (
            <div key={item.id} className="flex justify-between items-start border-b border-stone-200 pb-6 group">
              <div className="pr-4">
                <h3 className="text-xl font-serif mb-1 group-hover:text-amber-600 transition-colors">{item.name}</h3>
                <p className="text-stone-500 text-sm italic">{item.description}</p>
              </div>
              <div className="text-lg font-medium text-amber-600">{item.price}</div>
            </div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="bg-stone-900 text-white py-24 px-6 md:px-12">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div className="order-2 md:order-1">
            <img
              src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=1974"
              className="rounded-sm shadow-2xl"
              alt="Our Chef"
            />
          </div>
          <div className="order-1 md:order-2">
            <h2 className="text-4xl font-serif mb-6">Our Story</h2>
            <p className="text-stone-400 mb-6 leading-relaxed">
              Founded in 2010, Lumière was born out of a passion for traditional French techniques reimagined with modern flair. Our philosophy is simple: source the finest local ingredients and treat them with the respect they deserve.
            </p>
            <p className="text-stone-400 mb-8 leading-relaxed">
              Every dish we serve is a testament to our dedication to quality and our love for the art of gastronomy. Join us for an unforgettable evening of fine food and exceptional service.
            </p>
            <div className="italic text-amber-400 font-serif text-xl">— Chef de Cuisine, Andre Laurent</div>
          </div>
        </div>
      </section>

      {/* Footer / Contact Section */}
      <footer id="contact" className="bg-stone-50 py-16 px-6 md:px-12 border-t border-stone-200">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
          <div>
            <h4 className="text-lg font-serif mb-6 uppercase tracking-widest">Location</h4>
            <p className="text-stone-600">123 Gastronomy Lane<br />Culinary District, NY 10001</p>
          </div>
          <div>
            <h4 className="text-lg font-serif mb-6 uppercase tracking-widest">Hours</h4>
            <p className="text-stone-600">Mon - Thu: 5pm - 10pm<br />Fri - Sat: 5pm - 11pm<br />Sun: 4pm - 9pm</p>
          </div>
          <div>
            <h4 className="text-lg font-serif mb-6 uppercase tracking-widest">Contact</h4>
            <p className="text-stone-600">T: (555) 123-4567<br />E: reservations@lumiere.com</p>
          </div>
        </div>
        <div className="mt-16 pt-8 border-t border-stone-200 text-center text-stone-400 text-sm">
          &copy; {new Date().getFullYear()} Lumière Restaurant. All rights reserved.
        </div>
      </footer>
    </div>
  )
}

export default App
