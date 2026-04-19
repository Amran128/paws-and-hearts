import { useState } from "react";
import { motion } from "motion/react";
import { Heart, MapPin, Search } from "lucide-react";

const PETS = [
  {
    id: 1,
    name: "Oliver",
    type: "Dog",
    breed: "Golden Retriever Mix",
    age: "2 years",
    location: "Downtown Shelter",
    image: "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&q=80&w=700",
    tags: ["Friendly", "Good with kids"]
  },
  {
    id: 2,
    name: "Luna",
    type: "Cat",
    breed: "Domestic Shorthair",
    age: "10 months",
    location: "Westside Rescue",
    image: "https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&q=80&w=700",
    tags: ["Playful", "Indoor only"]
  },
  {
    id: 3,
    name: "Cooper",
    type: "Dog",
    breed: "Beagle",
    age: "4 years",
    location: "East Rescue Clinic",
    image: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=700",
    tags: ["Calm", "Loves walks"]
  },
  {
    id: 4,
    name: "Bella",
    type: "Dog",
    breed: "French Bulldog",
    age: "1 year",
    location: "Downtown Shelter",
    image: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&q=80&w=700",
    tags: ["Snuggler", "Apartment friendly"]
  },
  {
    id: 5,
    name: "Milo",
    type: "Cat",
    breed: "British Shorthair",
    age: "3 years",
    location: "Northside Haven",
    image: "https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?auto=format&fit=crop&q=80&w=700",
    tags: ["Independent", "Quiet"]
  },
  {
    id: 6,
    name: "Daisy",
    type: "Dog",
    breed: "Labrador Mix",
    age: "6 months",
    location: "Westside Rescue",
    image: "https://images.unsplash.com/photo-1593134257782-e89567b7718a?auto=format&fit=crop&q=80&w=700",
    tags: ["High energy", "Needs training"]
  }
];

export function PetListing() {
  const [likedPets, setLikedPets] = useState<Set<number>>(new Set());
  const [searchQuery, setSearchQuery] = useState("");

  const toggleLike = (petId: number) => {
    setLikedPets(prev => {
      const newSet = new Set(prev);
      if (newSet.has(petId)) {
        newSet.delete(petId);
      } else {
        newSet.add(petId);
      }
      return newSet;
    });
  };

  const filteredPets = PETS.filter(pet => {
    const query = searchQuery.toLowerCase();
    return (
      pet.name.toLowerCase().includes(query) ||
      pet.breed.toLowerCase().includes(query) ||
      pet.type.toLowerCase().includes(query) ||
      pet.tags.some(tag => tag.toLowerCase().includes(query))
    );
  });

  return (
    <section id="adopt" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div>
          <h3 className="font-display text-[28px] font-normal text-stone-900 mb-4">The ones waiting for you</h3>
          <p className="text-[14px] text-stone-600 max-w-md">Browse our available pets and find the perfect companion for your lifestyle. Filter by type, age, and more.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" size={18} />
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name, breed..." 
              className="pl-10 pr-4 py-3 bg-white border border-stone-200 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all w-full md:w-64"
            />
          </div>
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="bg-white border border-stone-200 text-stone-700 px-6 py-3 rounded-full font-medium text-sm hover:bg-stone-50 transition-colors outline-none flex-shrink-0">
            Filters
          </motion.button>
        </div>
      </div>

      {filteredPets.length === 0 ? (
        <div className="py-20 text-center flex flex-col items-center">
          <div className="w-16 h-16 bg-stone-100 rounded-full flex items-center justify-center text-stone-400 mb-4">
            <Search size={24} />
          </div>
          <h4 className="font-display text-[20px] text-stone-900 mb-2">No pets found</h4>
          <p className="text-stone-500 text-[14px]">We couldn't find any furry friends matching "{searchQuery}".</p>
          <motion.button 
            whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
            onClick={() => setSearchQuery("")}
            className="mt-6 text-orange-500 font-medium hover:text-orange-600 text-sm outline-none"
          >
            Clear Search
          </motion.button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPets.map((pet, idx) => {
            const isLiked = likedPets.has(pet.id);
            return (
              <motion.div 
                key={pet.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group bg-white rounded-[32px] p-3 flex flex-col border border-stone-200/50 hover:border-orange-500/20 transition-all duration-300"
              >
              <div className="relative h-64 md:h-72 w-full rounded-[20px] overflow-hidden bg-orange-100 flex items-center justify-center mb-4 shrink-0">
                <img 
                  src={pet.image} 
                  alt={pet.name} 
                  className="w-full h-full object-cover group-hover:scale-105 filter saturate-[1.1] contrast-[1.05] group-hover:saturate-100 group-hover:contrast-100 transition-all duration-700 ease-out"
                  referrerPolicy="no-referrer"
                />
                <motion.button 
                  whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
                  onClick={() => toggleLike(pet.id)}
                  className={`absolute top-4 right-4 p-2.5 backdrop-blur-md rounded-full transition-colors outline-none ${
                    isLiked ? 'bg-white text-orange-500' : 'bg-white/50 text-stone-900 hover:bg-white hover:text-orange-500'
                  }`}
                >
                  <Heart size={20} className={isLiked ? 'fill-orange-500' : ''} />
                </motion.button>
                <div className="absolute bottom-4 left-4 flex gap-2">
                  {pet.tags.map(tag => (
                    <span key={tag} className="badge-tag shadow-sm backdrop-blur-md bg-orange-100/90 text-orange-600">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="px-3 pb-4">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h4 className="font-display text-[18px] text-stone-900 mb-1">{pet.name}</h4>
                    <p className="text-stone-600 text-[13px]">{pet.breed}</p>
                  </div>
                  <span className="badge-tag">
                    {pet.age}
                  </span>
                </div>
                
                <div className="flex items-center gap-1.5 text-stone-400 mt-4 mb-5">
                  <MapPin size={16} />
                  <span className="text-sm">{pet.location}</span>
                </div>
                
                <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="w-full bg-stone-50 hover:bg-stone-900 text-stone-900 hover:text-white font-medium py-3.5 rounded-2xl transition-colors duration-300 outline-none">
                  View Details
                </motion.button>
              </div>
            </motion.div>
          );
        })}
      </div>
      )}
      
      <div className="mt-16 text-center">
        <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="bg-white border-2 border-stone-200 text-stone-900 hover:border-stone-900 px-8 py-4 rounded-full font-bold transition-colors outline-none">
          View All Friends
        </motion.button>
      </div>
    </section>
  );
}
