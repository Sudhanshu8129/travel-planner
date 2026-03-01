export type Hotel = {
  id: number;
  name: string;
  city: string;
  area: string;
  distance: string;
  rating: number;
  reviews: number;
  coupleFriendly: boolean;
  freeCancellation: boolean;
  amenities: string[];
  originalPrice: number;
  discountedPrice: number;
  taxes: number;
  image: string;
};

const hotels: Hotel[] = [
 {
  id: 1,
  name: "Hotel The Ventus Near Delhi Airport",
  city: "Delhi",
  area: "Mahipalpur",
  distance: "1.5 km drive to Aero City Metro Station",
  rating: 4.1,
  reviews: 6897,
  coupleFriendly: true,
  freeCancellation: true,
  amenities: ["Gym", "Restaurant", "WiFi"],
  originalPrice: 15999,
  discountedPrice: 1574,
  taxes: 238,
    image:
      "https://media.easemytrip.com/media/Hotel/SHL-1903187650662/Hotel/HotelKn4CPf.png",
      lat: 28.5437,
  lng: 77.1201
},
  
  {
  id: 2,
  name: "Taj Gateway",
  city: "Mumbai",
  area: "Colaba",
  distance: "500 m from Gateway of India",
  rating: 4.8,
  reviews: 12450,
  coupleFriendly: true,
  freeCancellation: true,
  amenities: ["Pool", "Spa", "Restaurant"],
  originalPrice: 12000,
  discountedPrice: 8500,
  taxes: 1100,
  image: "https://cdn.kiwicollection.com/media/property/PR002928/ll/002928-01-TMPM_Ex_Gateway_0084_Crop.jpg",
  lat: 18.9218,
  lng: 72.8330
},
  {
    id: 3,
    name: "Blue Diamond",
    city: "Pune",
    area: "Koregaon Park",
    distance: "2 km from Osho Garden",
    rating: 4.5,
    reviews: 4320,
    coupleFriendly: true,
    freeCancellation: false,
    amenities: ["Restaurant", "Parking", "WiFi"],
    originalPrice: 4800,
    discountedPrice: 3200,
    taxes: 420,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4_MUqHcyeKa3B0suCd2WLcV2VVRrbt5M5ww&s",
  },

  /* ---------- NEW HOTELS ---------- */

  {
    id: 4,
    name: "The Oberoi Udaivilas",
    city: "Udaipur",
    area: "Lake Pichola",
    distance: "3 km from City Palace",
    rating: 4.9,
    reviews: 9850,
    coupleFriendly: true,
    freeCancellation: true,
    amenities: ["Luxury Spa", "Infinity Pool", "Fine Dining"],
    originalPrice: 18000,
    discountedPrice: 12000,
    taxes: 1800,
    image:
      "https://media.cntraveler.com/photos/5c06e5a801ffc86b13da2529/16:9/w_2560%2Cc_limit/The-Oberoi-Udaivilas%2C-Udaipur__2018_Chandni----the-al-fresco-dining---The-Oberoi-Udaivilas%2C-Udaipur.jpg",
  },
  {
    id: 5,
    name: "ITC Grand Chola",
    city: "Chennai",
    area: "Guindy",
    distance: "7 km from Chennai Airport",
    rating: 4.7,
    reviews: 11240,
    coupleFriendly: true,
    freeCancellation: true,
    amenities: ["Spa", "Multiple Restaurants", "Pool"],
    originalPrice: 9800,
    discountedPrice: 7600,
    taxes: 950,
    image:
      "https://www.itchotels.com/content/dam/itchotels/in/umbrella/itc/hotels/itcgrandchola-chennai/images/overview/overview-desktop/exterior-dusk.png",
  },
  {
    id: 6,
    name: "The Leela Palace",
    city: "Bangalore",
    area: "Old Airport Road",
    distance: "4 km from MG Road",
    rating: 4.8,
    reviews: 8450,
    coupleFriendly: true,
    freeCancellation: true,
    amenities: ["Luxury Spa", "Pool", "Bar"],
    originalPrice: 13500,
    discountedPrice: 9000,
    taxes: 1200,
    image:
      "https://images.trvl-media.com/lodging/1000000/860000/851500/851448/442c06a1.jpg",
  },
  {
    id: 7,
    name: "Hyatt Regency",
    city: "Hyderabad",
    area: "Gachibowli",
    distance: "5 km from HITEC City",
    rating: 4.6,
    reviews: 6780,
    coupleFriendly: true,
    freeCancellation: true,
    amenities: ["Gym", "Business Lounge", "Restaurant"],
    originalPrice: 8200,
    discountedPrice: 6400,
    taxes: 780,
    image:
      "https://cf.bstatic.com/xdata/images/hotel/max1024x768/244302177.jpg?k=5d1d70834c3154be86691f71ae5a669f2342dfe8ccbdb5d476084089d77e2ee9&o=",
  },
  {
    id: 8,
    name: "Novotel Beach Resort",
    city: "Goa",
    area: "Candolim",
    distance: "Beachfront Property",
    rating: 4.6,
    reviews: 7420,
    coupleFriendly: true,
    freeCancellation: true,
    amenities: ["Beach Access", "Pool", "Bar"],
    originalPrice: 6200,
    discountedPrice: 4800,
    taxes: 650,
    image:
      "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0a/97/e8/5a/novotel-facade.jpg",
  },
  {
    id: 9,
    name: "Radisson Blu",
    city: "Jaipur",
    area: "Tonk Road",
    distance: "6 km from Airport",
    rating: 4.5,
    reviews: 5980,
    coupleFriendly: true,
    freeCancellation: true,
    amenities: ["Spa", "Pool", "Restaurant"],
    originalPrice: 7200,
    discountedPrice: 5500,
    taxes: 720,
    image:
      "https://q-xx.bstatic.com/xdata/images/hotel/840x460/184639647.jpg?k=7e41a8112600f7d07ebc1a225ea020543df5586a3abb44cb8f12c3ae5ee67b8b&o=",
  },
  {
    id: 10,
    name: "Vivanta by Taj",
    city: "Kolkata",
    area: "Salt Lake",
    distance: "2 km from City Center",
    rating: 4.6,
    reviews: 6340,
    coupleFriendly: true,
    freeCancellation: true,
    amenities: ["Gym", "Restaurant", "Bar"],
    originalPrice: 7800,
    discountedPrice: 6000,
    taxes: 800,
    image:
      "https://imgstaticcontent.lbb.in/lbbnew/wp-content/uploads/sites/1/2018/05/18183918/180518_Taj_04.jpg",
  },
];

export default hotels;