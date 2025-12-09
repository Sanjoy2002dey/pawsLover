import React, { useState } from 'react';
import { Heart, Search, Mail, Phone, MapPin, Filter, ChevronRight, Check, X } from 'lucide-react';

// Sample pet data with royalty-free image URLs from Pixabay
const petsData = [
  {
    id: 1,
    name: "Bella",
    species: "Dog",
    breed: "Mixed Breed",
    age: "2 years",
    gender: "Female",
    size: "Medium",
    image: "https://cdn.pixabay.com/photo/2016/12/13/05/15/puppy-1903313_1280.jpg",
    description: "Bella is a gentle, friendly dog who loves belly rubs and walks. She's used to people, gets along well with children, and is great for an apartment or house.",
    temperament: ["Calm", "Affectionate", "Playful", "Good with other pets"],
    health: "Vaccinated, de-wormed, healthy heart. Spayed.",
    story: "Bella was found abandoned but has blossomed into a loving companion. She's ready for her forever home!",
    requirements: "A loving home with people who can take evening walks and give some love & care."
  },
  {
    id: 2,
    name: "Max",
    species: "Dog",
    breed: "Labrador Retriever",
    age: "3 years",
    gender: "Male",
    size: "Small",
    image: "https://cdn.pixabay.com/photo/2019/08/19/07/45/corgi-4415649_1280.jpg",
    description: "Max is an energetic and loyal companion who loves to play fetch and go on adventures.",
    temperament: ["Energetic", "Loyal", "Friendly", "Trainable"],
    health: "Fully vaccinated, neutered, excellent health.",
    story: "Max's previous owner couldn't keep him due to moving abroad. He's house-trained and well-behaved.",
    requirements: "Active family with a yard, time for daily exercise and play."
  },
  {
    id: 3,
    name: "Luna",
    species: "Cat",
    breed: "Domestic Shorthair",
    age: "1 year",
    gender: "Female",
    size: "Small",
    image: "https://cdn.pixabay.com/photo/2014/11/30/14/11/cat-551554_1280.jpg",
    description: "Luna is a curious and playful kitten who loves to explore and cuddle in the evening.",
    temperament: ["Curious", "Playful", "Independent", "Affectionate"],
    health: "Vaccinated, spayed, healthy.",
    story: "Luna was rescued as a stray kitten and has grown into a beautiful, loving cat.",
    requirements: "Indoor home, regular playtime, and lots of love."
  },
  {
    id: 4,
    name: "Charlie",
    species: "Cat",
    breed: "Persian Mix",
    age: "4 years",
    gender: "Male",
    size: "Medium",
    image: "https://cdn.pixabay.com/photo/2017/02/20/18/03/cat-2083492_1280.jpg",
    description: "Charlie is a calm, laid-back cat who enjoys quiet environments and gentle companionship.",
    temperament: ["Calm", "Gentle", "Quiet", "Relaxed"],
    health: "Fully vaccinated, neutered, good health.",
    story: "Charlie was surrendered when his elderly owner moved to assisted living. He's looking for a peaceful home.",
    requirements: "Quiet home, patient owner, indoor living."
  },
  {
    id: 5,
    name: "Rocky",
    species: "Dog",
    breed: "Labrador Retriever",
    age: "5 years",
    gender: "Male",
    size: "Large",
    image: "https://cdn.pixabay.com/photo/2016/02/19/15/46/dog-1210559_1280.jpg",
    description: "Rocky is a protective and intelligent dog, perfect for an experienced owner looking for a loyal companion.",
    temperament: ["Protective", "Intelligent", "Loyal", "Alert"],
    health: "Vaccinated, neutered, healthy joints.",
    story: "Rocky was trained as a guard dog but is gentle with his family. Needs an experienced handler.",
    requirements: "Experienced dog owner, secure yard, regular training and exercise."
  },
  {
    id: 6,
    name: "Daisy",
    species: "Cat",
    breed: "Calico",
    age: "6 months",
    gender: "Female",
    size: "Small",
    image: "https://cdn.pixabay.com/photo/2017/11/09/21/41/cat-2934720_1280.jpg",
    description: "Daisy is a sweet and social kitten who loves attention and playing with toys.",
    temperament: ["Social", "Playful", "Sweet", "Energetic"],
    health: "Vaccinated, will be spayed soon, excellent health.",
    story: "Daisy was born in foster care and is ready to find her forever family.",
    requirements: "Home where she'll get plenty of attention and playtime."
  }
];

const testimonials = [
  {
    name: "Putu Sahuu",
    pet: "Maxi",
    text: "Adopting Maxi was the best decision we ever made! The process was smooth and the team was so helpful.",
    image: "https://cdn.pixabay.com/photo/2017/08/06/12/06/people-2591874_1280.jpg"
  },
  {
    name: "Mainak Sarkar",
    pet: "Cheeku",
    text: "Cheeku has brought so much joy to our home. Thank you for connecting us with our perfect companion!",
    image: "https://cdn.pixabay.com/photo/2016/11/21/12/42/beard-1845166_1280.jpg"
  },
  {
    name: "Anjali Kumari",
    pet: "Goluu",
    text: "The staff was amazing in helping us find Goluu. She's now a beloved member of our family!",
    image: "https://cdn.pixabay.com/photo/2017/08/01/08/29/woman-2563491_1280.jpg"
  }
];

const blogPosts = [
  {
    title: "Preparing Your Home for a New Pet",
    excerpt: "Essential tips and checklist for welcoming your new furry friend home.",
    date: "Nov 15, 2024"
  },
  {
    title: "Understanding Pet Behavior",
    excerpt: "Learn to read your pet's body language and build a stronger bond.",
    date: "Nov 10, 2024"
  },
  {
    title: "Nutrition Guide for Dogs and Cats",
    excerpt: "What you need to know about feeding your pet a balanced diet.",
    date: "Nov 5, 2024"
  }
];

const PetAdoptionWebsite = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedPet, setSelectedPet] = useState(null);
  const [filters, setFilters] = useState({ species: 'all', size: 'all', age: 'all' });
  const [showFilters, setShowFilters] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const filteredPets = petsData.filter(pet => {
    if (filters.species !== 'all' && pet.species.toLowerCase() !== filters.species) return false;
    if (filters.size !== 'all' && pet.size.toLowerCase() !== filters.size) return false;
    return true;
  });

  const renderNav = () => (
    <nav className="bg-white shadow-md fixed w-full top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center cursor-pointer" onClick={() => setCurrentPage('home')}>
            <Heart className="text-rose-500 mr-2" size={32} fill="currentColor" />
            <span className="text-2xl font-bold text-gray-800">PawsLover</span>
          </div>
          <div className="hidden md:flex space-x-8">
            {['home', 'adopt', 'about', 'process', 'contact'].map(page => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`${currentPage === page ? 'text-rose-500 border-b-2 border-rose-500' : 'text-gray-600 hover:text-rose-500'} transition pb-1 capitalize font-medium`}
              >
                {page === 'adopt' ? 'Adopt a Pet' : page}
              </button>
            ))}
          </div>
          <button className="md:hidden text-gray-600">
            <Filter size={24} />
          </button>
        </div>
      </div>
    </nav>
  );

  const renderHero = () => (
    <div className="relative bg-gradient-to-r from-rose-500 to-pink-600 text-white pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Find Forever Homes for Loving Pets
            </h1>
            <p className="text-xl mb-8 text-rose-50">
              We connect rescued and surrendered pets with caring families. Browse our adoptable pets and give a new friend a loving home.
            </p>
            <button 
              onClick={() => setCurrentPage('adopt')}
              className="bg-white text-rose-500 px-8 py-4 rounded-full font-semibold text-lg hover:bg-rose-50 transition shadow-lg inline-flex items-center"
            >
              See Pets for Adoption
              <ChevronRight className="ml-2" size={20} />
            </button>
          </div>
          <div className="hidden md:block">
            <img 
              src="https://cdn.pixabay.com/photo/2017/09/25/13/12/dog-2785074_1280.jpg" 
              alt="Happy pets" 
              className="rounded-2xl shadow-2xl"
            />
          </div>
        </div>
      </div>
    </div>
  );

  const renderFeaturedPets = () => (
    <div className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center mb-4 text-gray-800">Featured Pets</h2>
        <p className="text-center text-gray-600 mb-12 text-lg">Meet some of our wonderful pets waiting for their forever homes</p>
        <div className="grid md:grid-cols-3 gap-8">
          {petsData.slice(0, 3).map(pet => (
            <div key={pet.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition cursor-pointer" onClick={() => { setSelectedPet(pet); setCurrentPage('petProfile'); }}>
              <img src={pet.image} alt={pet.name} className="w-full h-64 object-cover" />
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-2 text-gray-800">{pet.name}</h3>
                <p className="text-gray-600 mb-4">{pet.breed} • {pet.age} • {pet.gender}</p>
                <p className="text-gray-700 mb-4">{pet.description.substring(0, 100)}...</p>
                <button className="text-rose-500 font-semibold hover:text-rose-600 inline-flex items-center">
                  Learn More
                  <ChevronRight size={16} className="ml-1" />
                </button>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-12">
          <button 
            onClick={() => setCurrentPage('adopt')}
            className="bg-rose-500 text-white px-8 py-3 rounded-full font-semibold hover:bg-rose-600 transition"
          >
            View All Pets
          </button>
        </div>
      </div>
    </div>
  );

  const renderTestimonials = () => (
    <div className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center mb-4 text-gray-800">Success Stories</h2>
        <p className="text-center text-gray-600 mb-12 text-lg">Hear from our happy adopters</p>
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, idx) => (
            <div key={idx} className="bg-gray-50 p-6 rounded-xl">
              <div className="flex items-center mb-4">
                <img src={testimonial.image} alt={testimonial.name} className="w-16 h-16 rounded-full object-cover mr-4" />
                <div>
                  <h4 className="font-bold text-gray-800">{testimonial.name}</h4>
                  <p className="text-sm text-gray-600">Adopted {testimonial.pet}</p>
                </div>
              </div>
              <p className="text-gray-700 italic">"{testimonial.text}"</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderAdoptionListings = () => (
    <div className="pt-24 pb-16 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold mb-4 text-gray-800">Available Pets for Adoption</h1>
        <p className="text-gray-600 mb-8 text-lg">Find your perfect companion from our loving pets</p>
        
        <div className="bg-white p-6 rounded-xl shadow-md mb-8">
          <div className="flex flex-wrap gap-4 items-center">
            <div className="flex items-center">
              <Filter className="text-gray-600 mr-2" size={20} />
              <span className="font-semibold text-gray-700">Filter by:</span>
            </div>
            <select 
              value={filters.species} 
              onChange={(e) => setFilters({...filters, species: e.target.value})}
              className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-rose-500"
            >
              <option value="all">All Species</option>
              <option value="dog">Dogs</option>
              <option value="cat">Cats</option>
            </select>
            <select 
              value={filters.size} 
              onChange={(e) => setFilters({...filters, size: e.target.value})}
              className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-rose-500"
            >
              <option value="all">All Sizes</option>
              <option value="small">Small</option>
              <option value="medium">Medium</option>
              <option value="large">Large</option>
            </select>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {filteredPets.map(pet => (
            <div key={pet.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition cursor-pointer" onClick={() => { setSelectedPet(pet); setCurrentPage('petProfile'); }}>
              <div className="relative">
                <img src={pet.image} alt={pet.name} className="w-full h-64 object-cover" />
                <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-full text-sm font-semibold text-rose-500">
                  {pet.species}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-2 text-gray-800">{pet.name}</h3>
                <div className="flex flex-wrap gap-2 mb-3">
                  <span className="bg-gray-100 px-3 py-1 rounded-full text-sm text-gray-700">{pet.breed}</span>
                  <span className="bg-gray-100 px-3 py-1 rounded-full text-sm text-gray-700">{pet.age}</span>
                  <span className="bg-gray-100 px-3 py-1 rounded-full text-sm text-gray-700">{pet.size}</span>
                </div>
                <p className="text-gray-700 mb-4">{pet.description.substring(0, 100)}...</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {pet.temperament.slice(0, 3).map((trait, idx) => (
                    <span key={idx} className="bg-rose-50 text-rose-600 px-2 py-1 rounded text-xs font-medium">{trait}</span>
                  ))}
                </div>
                <button className="w-full bg-rose-500 text-white py-2 rounded-lg font-semibold hover:bg-rose-600 transition">
                  View Profile
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderPetProfile = () => {
    if (!selectedPet) return null;
    
    return (
      <div className="pt-24 pb-16 bg-gray-50 min-h-screen">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <button 
            onClick={() => setCurrentPage('adopt')}
            className="text-rose-500 mb-6 inline-flex items-center hover:text-rose-600"
          >
            ← Back to Listings
          </button>
          
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="md:flex">
              <div className="md:w-1/2">
                <img src={selectedPet.image} alt={selectedPet.name} className="w-full h-96 md:h-full object-cover" />
              </div>
              <div className="md:w-1/2 p-8">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h1 className="text-4xl font-bold mb-2 text-gray-800">{selectedPet.name}</h1>
                    <p className="text-xl text-gray-600">{selectedPet.breed}</p>
                  </div>
                  <Heart className="text-rose-500 cursor-pointer hover:fill-current" size={32} />
                </div>
                
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <p className="text-sm text-gray-600">Age</p>
                    <p className="font-semibold text-gray-800">{selectedPet.age}</p>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <p className="text-sm text-gray-600">Gender</p>
                    <p className="font-semibold text-gray-800">{selectedPet.gender}</p>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <p className="text-sm text-gray-600">Size</p>
                    <p className="font-semibold text-gray-800">{selectedPet.size}</p>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <p className="text-sm text-gray-600">Species</p>
                    <p className="font-semibold text-gray-800">{selectedPet.species}</p>
                  </div>
                </div>

                <div className="mb-6">
                  <h3 className="font-bold text-lg mb-2 text-gray-800">About {selectedPet.name}</h3>
                  <p className="text-gray-700">{selectedPet.description}</p>
                </div>

                <div className="mb-6">
                  <h3 className="font-bold text-lg mb-2 text-gray-800">Temperament</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedPet.temperament.map((trait, idx) => (
                      <span key={idx} className="bg-rose-100 text-rose-700 px-3 py-1 rounded-full text-sm font-medium">
                        {trait}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mb-6">
                  <h3 className="font-bold text-lg mb-2 text-gray-800">Health Status</h3>
                  <p className="text-gray-700">{selectedPet.health}</p>
                </div>

                <div className="mb-6">
                  <h3 className="font-bold text-lg mb-2 text-gray-800">{selectedPet.name}'s Story</h3>
                  <p className="text-gray-700">{selectedPet.story}</p>
                </div>

                <div className="mb-6">
                  <h3 className="font-bold text-lg mb-2 text-gray-800">Looking For</h3>
                  <p className="text-gray-700">{selectedPet.requirements}</p>
                </div>

                <button 
                  onClick={() => {setCurrentPage('contact'); setFormData({...formData, message: `I'm interested in adopting ${selectedPet.name}`})}}
                  className="w-full bg-rose-500 text-white py-4 rounded-xl font-bold text-lg hover:bg-rose-600 transition shadow-lg"
                >
                  Send Adoption Request
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderAbout = () => (
    <div className="pt-24 pb-16 bg-white min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold mb-6 text-gray-800 text-center">About Us</h1>
        <div className="prose max-w-none">
          <div className="bg-gradient-to-r from-rose-50 to-pink-50 p-8 rounded-2xl mb-8">
            <h2 className="text-3xl font-bold mb-4 text-gray-800">Our Mission</h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              At PawsLover, we're dedicated to connecting rescued and surrendered pets with loving families. 
              We believe every pet deserves a second chance at happiness, and every family deserves the joy 
              that comes with pet companionship.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div className="bg-gray-50 p-6 rounded-xl">
              <h3 className="text-2xl font-bold mb-3 text-gray-800">Who We Are</h3>
              <p className="text-gray-700">
                We're a passionate team of volunteers, veterinarians, and animal lovers who have come together 
                to make a difference in the lives of homeless pets. Our shelter operates with transparency, 
                compassion, and a commitment to animal welfare.
              </p>
            </div>
            <div className="bg-gray-50 p-6 rounded-xl">
              <h3 className="text-2xl font-bold mb-3 text-gray-800">Our Values</h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start"><Check className="text-rose-500 mr-2 flex-shrink-0 mt-1" size={20} /> Compassion for all animals</li>
                <li className="flex items-start"><Check className="text-rose-500 mr-2 flex-shrink-0 mt-1" size={20} /> Transparent adoption process</li>
                <li className="flex items-start"><Check className="text-rose-500 mr-2 flex-shrink-0 mt-1" size={20} /> Lifelong support for adopters</li>
                <li className="flex items-start"><Check className="text-rose-500 mr-2 flex-shrink-0 mt-1" size={20} /> Community education</li>
              </ul>
            </div>
          </div>

          <div className="bg-rose-500 text-white p-8 rounded-2xl text-center">
            <h3 className="text-3xl font-bold mb-4">Join Our Mission</h3>
            <p className="text-lg mb-6">
              Whether you're looking to adopt, volunteer, or support our cause, there are many ways to get involved.
            </p>
            <button 
              onClick={() => setCurrentPage('contact')}
              className="bg-white text-rose-500 px-8 py-3 rounded-full font-semibold hover:bg-rose-50 transition"
            >
              Get in Touch
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderProcess = () => (
    <div className="pt-24 pb-16 bg-gray-50 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl md:text-5xl font-bold mb-6 text-gray-800 text-center">How Adoption Works</h1>
        <p className="text-center text-gray-600 mb-16 text-lg max-w-3xl mx-auto">
          Our transparent, step-by-step adoption process ensures every pet finds the perfect home. 
          We're here to guide you through every step of your adoption journey.
        </p>

        {/* Visual Timeline */}
        <div className="relative mb-16">
          {[
            { 
              step: 1, 
              title: "Browse & Choose", 
              description: "Explore our available pets and find the one that matches your lifestyle and preferences. Use our filters to narrow down by species, size, age, and temperament.",
              icon: "🔍",
              tips: ["Consider your living space and daily schedule", "Think about activity level compatibility", "Review each pet's temperament and needs"]
            },
            { 
              step: 2, 
              title: "Submit Application", 
              description: "Fill out our comprehensive adoption application form with your details, living situation, and why you'd like to adopt. This helps us understand your expectations and ensure a good match.",
              icon: "📝",
              tips: ["Be honest about your lifestyle and experience", "Provide references if requested", "Include all household members in the decision"]
            },
            { 
              step: 3, 
              title: "Application Review", 
              description: "Our adoption team reviews your application carefully. We may contact your references and verify information to ensure the best placement for the pet.",
              icon: "✅",
              tips: ["Response time: 2-3 business days", "We may call for additional questions", "Patience ensures the right match"]
            },
            { 
              step: 4, 
              title: "Home Visit & Interview", 
              description: "Our team will schedule a home visit to ensure your living space is suitable and safe. This is also a great opportunity for you to ask questions and learn about pet care.",
              icon: "🏠",
              tips: ["Prepare your space beforehand", "Show where the pet will sleep and eat", "Ask about training and care tips"]
            },
            { 
              step: 5, 
              title: "Meet & Greet", 
              description: "Visit our shelter to meet your chosen pet in person. Spend quality time together to see if the connection feels right. Bring family members who will interact with the pet.",
              icon: "🤝",
              tips: ["Allow the pet to approach you first", "Observe behavior in different settings", "Bring existing pets if applicable"]
            },
            { 
              step: 6, 
              title: "Adoption Agreement", 
              description: "Review and sign adoption papers, which include our adoption agreement and pet care guidelines. Pay the adoption fee, which covers vaccinations, spaying/neutering, and medical care.",
              icon: "📄",
              tips: ["Read all terms carefully", "Ask about any unclear policies", "Keep copies of all documents"]
            },
            { 
              step: 7, 
              title: "Take Your Pet Home", 
              description: "Welcome your new family member home! We'll provide you with all necessary supplies, medical records, and guidance for the first few weeks. Schedule your first vet visit within 72 hours.",
              icon: "🎉",
              tips: ["Have supplies ready before arrival", "Create a quiet, safe space initially", "Follow transition guidelines provided"]
            },
            { 
              step: 8, 
              title: "Follow-up Support", 
              description: "We provide ongoing support with regular check-ins to ensure a smooth transition. Contact us anytime with questions or concerns. We're here for the lifetime of your pet.",
              icon: "💝",
              tips: ["Join our adopter support group", "Attend free training sessions", "Update us on your pet's progress"]
            }
          ].map((item, idx) => (
            <div key={item.step} className="relative">
              {/* Connector Line */}
              {idx < 7 && (
                <div className="hidden md:block absolute left-8 top-20 w-0.5 h-full bg-rose-200 z-0" />
              )}
              
              <div className="relative bg-white p-8 rounded-2xl shadow-lg mb-8 hover:shadow-xl transition">
                <div className="flex items-start gap-6">
                  {/* Step Number Circle */}
                  <div className="flex-shrink-0">
                    <div className="bg-gradient-to-br from-rose-500 to-pink-600 text-white w-16 h-16 rounded-full flex items-center justify-center font-bold text-2xl shadow-lg">
                      {item.step}
                    </div>
                    <div className="text-4xl text-center mt-2">{item.icon}</div>
                  </div>
                  
                  {/* Content */}
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold mb-3 text-gray-800">{item.title}</h3>
                    <p className="text-gray-700 mb-4 text-lg leading-relaxed">{item.description}</p>
                    
                    {/* Tips Section */}
                    <div className="bg-rose-50 p-4 rounded-lg">
                      <h4 className="font-semibold text-rose-700 mb-2 flex items-center">
                        💡 Helpful Tips:
                      </h4>
                      <ul className="space-y-1">
                        {item.tips.map((tip, tipIdx) => (
                          <li key={tipIdx} className="text-gray-700 text-sm flex items-start">
                            <span className="text-rose-500 mr-2">•</span>
                            <span>{tip}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Adoption Fees Section */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="bg-gradient-to-br from-rose-500 to-pink-600 text-white p-8 rounded-2xl shadow-lg">
            <h3 className="text-3xl font-bold mb-4">Adoption Fees</h3>
            <p className="text-rose-50 mb-6 text-lg leading-relaxed">
              Our adoption fees help cover the cost of veterinary care, vaccinations, spaying/neutering, microchipping, and shelter operations.
            </p>
            <div className="space-y-3 mb-6">
              <div className="bg-white bg-opacity-20 p-4 rounded-lg text-black">
                <div className="flex justify-between items-center">
                  <span className="font-semibold">Dogs (Adult)</span>
                  <span className="text-xl font-bold">Rs 5000-10000</span>
                </div>
              </div>

              <div className="bg-white bg-opacity-20 p-4 rounded-lg text-black">
                <div className="flex justify-between items-center">
                  <span className="font-semibold">Dogs (Puppy)</span>
                  <span className="text-xl font-bold">Rs 3000-6000</span>
                </div>
              </div>

              <div className="bg-white bg-opacity-20 p-4 rounded-lg text-black">
                <div className="flex justify-between items-center">
                  <span className="font-semibold">Cats (Adult)</span>
                  <span className="text-xl font-bold">Rs 3000-7000</span>
                </div>
              </div>

              <div className="bg-white bg-opacity-20 p-4 rounded-lg text-black">
                <div className="flex justify-between items-center">
                  <span className="font-semibold">Cats (Kitten)</span>
                  <span className="text-xl font-bold">Rs 2000-5000</span>
                </div>
              </div>
            </div>

            <div className="bg-white bg-opacity-20 p-4 rounded-lg">
              <p className="font-semibold">✨ What's Included:</p>
              <ul className="mt-2 space-y-1 text-sm text-black">
                <li>• Complete veterinary examination</li>
                <li>• All age-appropriate vaccinations</li>
                <li>• Spaying/neutering surgery</li>
                <li>• Microchipping for identification</li>
                <li>• Deworming and flea treatment</li>
                <li>• 30-day pet insurance trial</li>
              </ul>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Special Programs</h3>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="bg-rose-100 p-2 rounded-lg mr-4">
                    <span className="text-2xl">🎖️</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800">Veterans & Seniors</h4>
                    <p className="text-gray-600 text-sm">50% off adoption fees for military veterans and seniors (65+)</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-rose-100 p-2 rounded-lg mr-4">
                    <span className="text-2xl">💰</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800">Financial Assistance</h4>
                    <p className="text-gray-600 text-sm">Payment plans and fee waivers available for qualified adopters</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-rose-100 p-2 rounded-lg mr-4">
                    <span className="text-2xl">👥</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800">Bonded Pairs</h4>
                    <p className="text-gray-600 text-sm">Adopt two bonded pets together and get 25% off total fees</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-rose-100 p-2 rounded-lg mr-4">
                    <span className="text-2xl">🐾</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800">Senior Pets (7+ years)</h4>
                    <p className="text-gray-600 text-sm">Reduced fees for senior pets who deserve loving homes too</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-amber-50 border-2 border-amber-200 p-6 rounded-2xl">
              <h4 className="font-bold text-amber-800 mb-2 flex items-center">
                ⚠️ Important Information
              </h4>
              <ul className="space-y-2 text-sm text-amber-900">
                <li>• All fees are non-refundable after adoption is finalized</li>
                <li>• Additional costs for special medical needs will be discussed</li>
                <li>• We accept cash, credit cards, and checks</li>
                <li>• No hidden fees - all costs are disclosed upfront</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Requirements Section */}
        <div className="bg-white p-8 rounded-2xl shadow-lg mb-12">
          <h3 className="text-3xl font-bold mb-6 text-gray-800 text-center">Adoption Requirements</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="bg-rose-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-4xl">📋</span>
              </div>
              <h4 className="font-bold text-lg mb-2 text-gray-800">Documentation</h4>
              <p className="text-gray-600 text-sm">Valid ID, proof of residence, and landlord approval if renting</p>
            </div>
            <div className="text-center">
              <div className="bg-rose-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-4xl">🎂</span>
              </div>
              <h4 className="font-bold text-lg mb-2 text-gray-800">Age Requirement</h4>
              <p className="text-gray-600 text-sm">Must be 21 years or older to adopt a pet</p>
            </div>
            <div className="text-center">
              <div className="bg-rose-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-4xl">❤️</span>
              </div>
              <h4 className="font-bold text-lg mb-2 text-gray-800">Commitment</h4>
              <p className="text-gray-600 text-sm">Willingness to provide lifelong care and love to your pet</p>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="bg-gray-50 p-8 rounded-2xl mb-12">
          <h3 className="text-3xl font-bold mb-6 text-gray-800 text-center">Frequently Asked Questions</h3>
          <div className="space-y-4 max-w-4xl mx-auto">
            {[
              { q: "How long does the adoption process take?", a: "Typically 1-2 weeks from application to bringing your pet home, depending on the completion of home visits and reference checks." },
              { q: "Can I return a pet if it doesn't work out?", a: "Yes, we have a 30-day trial period. If the match isn't right, we'll work with you to find a better fit or provide a full refund." },
              { q: "Do you offer training support?", a: "Absolutely! We provide free training resources and can recommend professional trainers. Some adoptions include a free training session." },
              { q: "What if my pet needs medical care after adoption?", a: "All pets come with a 14-day health guarantee. We also provide a trial pet insurance policy and can recommend veterinarians." }
            ].map((faq, idx) => (
              <div key={idx} className="bg-white p-6 rounded-xl shadow-md">
                <h4 className="font-bold text-lg text-gray-800 mb-2">Q: {faq.q}</h4>
                <p className="text-gray-700">A: {faq.a}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center bg-gradient-to-r from-rose-500 to-pink-600 p-12 rounded-2xl text-white shadow-2xl">
          <h3 className="text-4xl font-bold mb-4">Ready to Start Your Journey?</h3>
          <p className="text-xl mb-8 text-rose-50 max-w-2xl mx-auto">
            Every pet deserves a loving home, and every home deserves the joy of a furry companion. 
            Let's find your perfect match today!
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button 
              onClick={() => setCurrentPage('adopt')}
              className="bg-white text-rose-500 px-8 py-4 rounded-full font-bold text-lg hover:bg-rose-50 transition shadow-lg inline-flex items-center"
            >
              Browse Available Pets
              <ChevronRight className="ml-2" size={20} />
            </button>
            <button 
              onClick={() => setCurrentPage('contact')}
              className="bg-rose-700 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-rose-800 transition shadow-lg inline-flex items-center"
            >
              Contact Us
              <Mail className="ml-2" size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderContact = () => (
    <div className="pt-24 pb-16 bg-white min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold mb-6 text-gray-800 text-center">Get in Touch</h1>
        <p className="text-center text-gray-600 mb-12 text-lg">Have questions? We're here to help!</p>

        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Contact Information</h2>
            <div className="space-y-4">
              <div className="flex items-start">
                <MapPin className="text-rose-500 mr-4 flex-shrink-0 mt-1" size={24} />
                <div>
                  <h3 className="font-semibold text-gray-800">Address</h3>
                  <p className="text-gray-600">For now it's unknown!!!</p>
                </div>
              </div>
              <div className="flex items-start">
                <Phone className="text-rose-500 mr-4 flex-shrink-0 mt-1" size={24} />
                <div>
                  <h3 className="font-semibold text-gray-800">Phone</h3>
                  <p className="text-gray-600">+91 747805****</p>
                </div>
              </div>
              <div className="flex items-start">
                <Mail className="text-rose-500 mr-4 flex-shrink-0 mt-1" size={24} />
                <div>
                  <h3 className="font-semibold text-gray-800">Email</h3>
                  <p className="text-gray-600">san********@gmai.com</p>
                </div>
              </div>
            </div>

            <div className="mt-8 bg-rose-50 p-6 rounded-xl">
              <h3 className="font-bold text-lg mb-3 text-gray-800">Visit Us</h3>
              <p className="text-gray-700 mb-2"><strong>Hours:</strong></p>
              <p className="text-gray-600">Monday - Friday: 10am - 6pm</p>
              <p className="text-gray-600">Saturday - Sunday: 9am - 5pm</p>
              <p className="text-gray-600 mt-2 text-sm">Closed on major holidays</p>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Send Us a Message</h2>
            {formSubmitted ? (
              <div className="bg-green-50 border-2 border-green-500 rounded-xl p-8 text-center">
                <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Check className="text-white" size={32} />
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">Thank You!</h3>
                <p className="text-gray-700 mb-4">We've received your message and will get back to you within 24 hours.</p>
                <button 
                  onClick={() => setFormSubmitted(false)}
                  className="text-rose-500 font-semibold hover:text-rose-600"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setFormSubmitted(true); }}>
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Your Name *</label>
                  <input 
                    type="text" 
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-rose-500"
                    placeholder="Rahul Das"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Email Address *</label>
                  <input 
                    type="email" 
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-rose-500"
                    placeholder="name123@gmail.com"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Phone Number</label>
                  <input 
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-rose-500"
                    placeholder="+91 xxxxxxxxxx"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Message *</label>
                  <textarea 
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    rows={5}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-rose-500"
                    placeholder="Tell us about your inquiry or the pet you're interested in..."
                  />
                </div>
                <button 
                  type="submit"
                  className="w-full bg-rose-500 text-white py-3 rounded-lg font-bold hover:bg-rose-600 transition shadow-lg"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  const renderHome = () => (
    <div>
      {renderHero()}
      {renderFeaturedPets()}
      {renderTestimonials()}
      <div className="py-16 bg-gradient-to-r from-rose-500 to-pink-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Make a Difference?</h2>
          <p className="text-xl mb-8 text-rose-50">Every pet deserves a loving home. Start your adoption journey today!</p>
          <button 
            onClick={() => setCurrentPage('adopt')}
            className="bg-white text-rose-500 px-8 py-4 rounded-full font-bold text-lg hover:bg-rose-50 transition shadow-lg inline-flex items-center"
          >
            Browse Available Pets
            <ChevronRight className="ml-2" size={20} />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {renderNav()}
      {currentPage === 'home' && renderHome()}
      {currentPage === 'adopt' && renderAdoptionListings()}
      {currentPage === 'petProfile' && renderPetProfile()}
      {currentPage === 'about' && renderAbout()}
      {currentPage === 'process' && renderProcess()}
      {currentPage === 'contact' && renderContact()}
      
      <footer className="bg-gray-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <Heart className="text-rose-500 mr-2" size={28} fill="currentColor" />
                <span className="text-xl font-bold">PawsLover</span>
              </div>
              <p className="text-gray-400">Connecting loving pets with caring families.</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li><button onClick={() => setCurrentPage('home')} className="hover:text-white">Home</button></li>
                <li><button onClick={() => setCurrentPage('adopt')} className="hover:text-white">Adopt a Pet</button></li>
                <li><button onClick={() => setCurrentPage('about')} className="hover:text-white">About Us</button></li>
                <li><button onClick={() => setCurrentPage('process')} className="hover:text-white">Adoption Process</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Contact</h4>
              <ul className="space-y-2 text-gray-400">
                <li>For now it is</li>
                <li>Unknown</li>
                <li>+91 747805****</li>
                <li>san********@gmail.com</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Follow Us</h4>
              <p className="text-gray-400 mb-4">Stay connected for updates and pet stories!</p>
              <div className="flex space-x-4">
                <div className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center hover:bg-rose-500 cursor-pointer transition">f</div>
                <div className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center hover:bg-rose-500 cursor-pointer transition">t</div>
                <div className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center hover:bg-rose-500 cursor-pointer transition">in</div>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
            <p>© 2025 PawsLover. All rights reserved. Made with ❤️ for pets.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default PetAdoptionWebsite;
