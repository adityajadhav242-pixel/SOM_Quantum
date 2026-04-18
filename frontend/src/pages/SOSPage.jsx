import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, PhoneCall, MapPin, Hospital as HospitalIcon, Search, Navigation, Activity, Phone, ChevronDown, Map as MapIcon, Volume2, Clock } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

// Massive Hardcoded Data for Maharashtra Cities & Areas
const HOSPITAL_DATA = {
  'Pune': {
    'Bibewadi': [
      { name: 'Sahyadri Hospital', address: 'Plot No. 30C, Erandwane, Karve Rd', distance: '1.2 km', phone: '020-67213300', link: 'https://maps.google.com/?q=Sahyadri+Hospital+Bibewadi' },
      { name: 'Chaitanya Hospital', address: 'Market Yard, Pune', distance: '0.8 km', phone: '020-24261122', link: 'https://maps.google.com/?q=Chaitanya+Hospital+Bibewadi' },
      { name: 'Lodha Hospital', address: 'Vasant Baug, Bibewadi', distance: '1.5 km', phone: '020-24211111', link: 'https://maps.google.com/?q=Lodha+Hospital+Bibewadi' }
    ],
    'Kothrud': [
      { name: 'Sahyadri Super Speciality Hospital', address: 'Karve Rd, Kothrud', distance: '0.5 km', phone: '020-67213300', link: 'https://maps.google.com/?q=Sahyadri+Hospital+Kothrud' },
      { name: 'Deenanath Mangeshkar Hospital', address: 'Erandwane, Pune', distance: '2.1 km', phone: '020-40151000', link: 'https://maps.google.com/?q=Deenanath+Mangeshkar+Hospital' },
      { name: 'Krishna Hospital', address: 'Paud Road, Kothrud', distance: '1.0 km', phone: '020-25442544', link: 'https://maps.google.com/?q=Krishna+Hospital+Kothrud' }
    ],
    'Hadapsar': [
      { name: 'Noble Hospital', address: 'Magarpatta City, Hadapsar', distance: '0.5 km', phone: '020-66285000', link: 'https://maps.google.com/?q=Noble+Hospital+Hadapsar' },
      { name: 'Sahyadri Hospital', address: 'Hadapsar, Pune', distance: '1.2 km', phone: '020-67213400', link: 'https://maps.google.com/?q=Sahyadri+Hospital+Hadapsar' },
      { name: 'Villoo Poonawalla Hospital', address: 'Hadapsar, Pune', distance: '2.0 km', phone: '020-67215100', link: 'https://maps.google.com/?q=Villoo+Poonawalla+Hospital' }
    ],
    'Shivajinagar': [
      { name: 'Sancheti Hospital', address: 'Shivajinagar, Pune', distance: '0.4 km', phone: '020-25536262', link: 'https://maps.google.com/?q=Sancheti+Hospital+Pune' },
      { name: 'Hardikar Hospital', address: 'Shivajinagar, Pune', distance: '0.8 km', phone: '020-25535353', link: 'https://maps.google.com/?q=Hardikar+Hospital+Pune' },
      { name: 'Surya Hospital', address: 'Mangalwar Peth', distance: '1.5 km', phone: '020-66020000', link: 'https://maps.google.com/?q=Surya+Hospital+Pune' }
    ],
    'Deccan': [
      { name: 'Sahyadri Super Speciality Hospital', address: 'Karve Road, Deccan', distance: '0.5 km', phone: '020-67213300', link: 'https://maps.google.com/?q=Sahyadri+Deccan+Pune' },
      { name: 'Poona Hospital', address: 'LBS Road, Deccan', distance: '1.2 km', phone: '020-66020000', link: 'https://maps.google.com/?q=Poona+Hospital+Pune' },
      { name: 'Ratna Memorial Hospital', address: 'Senapati Bapat Road', distance: '1.8 km', phone: '020-41070000', link: 'https://maps.google.com/?q=Ratna+Memorial+Hospital' }
    ],
    'Warje': [
      { name: 'Mai Mangeshkar Hospital', address: 'Warje, Pune', distance: '0.3 km', phone: '020-40151111', link: 'https://maps.google.com/?q=Mai+Mangeshkar+Hospital+Warje' },
      { name: 'Sahyadri Hospital', address: 'Near Warje Bridge', distance: '1.1 km', phone: '020-67213300', link: 'https://maps.google.com/?q=Sahyadri+Hospital+Warje' },
      { name: 'Chaitanya Hospital', address: 'Warje, Pune', distance: '0.7 km', phone: '020-25211234', link: 'https://maps.google.com/?q=Chaitanya+Hospital+Warje' }
    ],
    'Katraj': [
      { name: 'Bharati Hospital', address: 'Dhankawadi, Katraj', distance: '0.6 km', phone: '020-24371116', link: 'https://maps.google.com/?q=Bharati+Hospital+Katraj' },
      { name: 'Rao Nursing Home', address: 'Katraj, Pune', distance: '1.2 km', phone: '020-24362222', link: 'https://maps.google.com/?q=Rao+Nursing+Home+Katraj' },
      { name: 'Pulse Hospital', address: 'Katraj-Kondhwa Road', distance: '1.5 km', phone: '020-24311000', link: 'https://maps.google.com/?q=Pulse+Hospital+Katraj' }
    ],
    'Swargate': [
      { name: 'Colony Nursing Home', address: 'Navi Peth, Swargate', distance: '0.5 km', phone: '020-24332233', link: 'https://maps.google.com/?q=Colony+Nursing+Home+Swargate' },
      { name: 'Aranyeshwar Hospital', address: 'Swargate, Pune', distance: '1.4 km', phone: '020-24221122', link: 'https://maps.google.com/?q=Aranyeshwar+Hospital+Pune' },
      { name: 'Sahyadri Hospital', address: 'Karve Road', distance: '2.2 km', phone: '020-67213300', link: 'https://maps.google.com/?q=Sahyadri+Hospital+Pune' }
    ],
    'Camp': [
      { name: 'Ruby Hall Clinic', address: 'Sassoon Road, Camp', distance: '0.5 km', phone: '020-66455100', link: 'https://maps.google.com/?q=Ruby+Hall+Clinic+Pune' },
      { name: 'Jehangir Hospital', address: 'Sassoon Road, Camp', distance: '0.7 km', phone: '020-66811000', link: 'https://maps.google.com/?q=Jehangir+Hospital+Pune' },
      { name: 'KEM Hospital', address: 'Rasta Peth, Camp', distance: '1.1 km', phone: '020-26217300', link: 'https://maps.google.com/?q=KEM+Hospital+Pune' }
    ],
    'Kondhwa': [
      { name: 'Inamdar Multispeciality Hospital', address: 'Fatima Nagar, Kondhwa', distance: '1.0 km', phone: '020-66812345', link: 'https://maps.google.com/?q=Inamdar+Hospital+Kondhwa' },
      { name: 'Satyanand Hospital', address: 'Kondhwa Khurd, Pune', distance: '0.6 km', phone: '020-26830111', link: 'https://maps.google.com/?q=Satyanand+Hospital+Kondhwa' },
      { name: 'Lifeline Hospital', address: 'NIBM Road, Kondhwa', distance: '1.5 km', phone: '020-26851111', link: 'https://maps.google.com/?q=Lifeline+Hospital+Kondhwa' }
    ],
    'Wakad': [
      { name: 'Lifepoint Multispecialty Hospital', address: 'Wakad Highway', distance: '0.4 km', phone: '020-67116411', link: 'https://maps.google.com/?q=Lifepoint+Hospital+Wakad' },
      { name: 'Surya Mother and Child Hospital', address: 'Wakad, Pune', distance: '1.2 km', phone: '020-67911911', link: 'https://maps.google.com/?q=Surya+Hospital+Wakad' },
      { name: 'Polaris Health', address: 'Wakad Road, Pune', distance: '0.8 km', phone: '020-27271010', link: 'https://maps.google.com/?q=Polaris+Health+Wakad' }
    ],
    'Hinjewadi': [
      { name: 'Ruby Hall Clinic', address: 'Phase 1, Hinjewadi', distance: '0.5 km', phone: '020-66911234', link: 'https://maps.google.com/?q=Ruby+Hall+Clinic+Hinjewadi' },
      { name: 'Sahyadri Hospital', address: 'Hinjewadi, Pune', distance: '1.5 km', phone: '020-67213400', link: 'https://maps.google.com/?q=Sahyadri+Hospital+Hinjewadi' },
      { name: 'Medipoint Hospital', address: 'Hinjewadi Road', distance: '2.0 km', phone: '020-67112000', link: 'https://maps.google.com/?q=Medipoint+Hospital+Hinjewadi' }
    ],
    'Baner': [
      { name: 'Jupiter Hospital', address: 'Baner, Pune', distance: '0.6 km', phone: '020-27219000', link: 'https://maps.google.com/?q=Jupiter+Hospital+Baner' },
      { name: 'Medipoint Hospital', address: 'Baner, Pune', distance: '1.2 km', phone: '020-67112000', link: 'https://maps.google.com/?q=Medipoint+Hospital+Baner' },
      { name: 'Lifeline Hospital', address: 'Baner Road, Pune', distance: '1.8 km', phone: '020-27291111', link: 'https://maps.google.com/?q=Lifeline+Hospital+Baner' }
    ],
    'Aundh': [
      { name: 'Shashwat Hospital', address: 'Aundh, Pune', distance: '0.5 km', phone: '020-67313333', link: 'https://maps.google.com/?q=Shashwat+Hospital+Aundh' },
      { name: 'Medipoint Hospital', address: 'Aundh, Pune', distance: '0.9 km', phone: '020-67112000', link: 'https://maps.google.com/?q=Medipoint+Hospital+Aundh' },
      { name: 'Vitalife Hospital', address: 'Aundh, Pune', distance: '1.5 km', phone: '020-25881010', link: 'https://maps.google.com/?q=Vitalife+Hospital+Aundh' }
    ],
    'Viman Nagar': [
      { name: 'Sahyadri Hospital', address: 'Viman Nagar, Pune', distance: '0.4 km', phone: '020-67213400', link: 'https://maps.google.com/?q=Sahyadri+Hospital+Viman+Nagar' },
      { name: 'Cloudnine Hospital', address: 'Viman Nagar, Pune', distance: '1.2 km', phone: '020-67994100', link: 'https://maps.google.com/?q=Cloudnine+Hospital+Viman+Nagar' },
      { name: 'Apollo Clinic', address: 'Viman Nagar, Pune', distance: '0.8 km', phone: '020-41315500', link: 'https://maps.google.com/?q=Apollo+Clinic+Viman+Nagar' }
    ],
    'Kalyani Nagar': [
      { name: 'Sahyadri Hospital', address: 'Near Kalyani Nagar', distance: '1.5 km', phone: '020-67213400', link: 'https://maps.google.com/?q=Sahyadri+Hospital+Pune' },
      { name: 'Cloudnine Hospital', address: 'Kalyani Nagar, Pune', distance: '0.6 km', phone: '020-67994100', link: 'https://maps.google.com/?q=Cloudnine+Hospital+Kalyani+Nagar' },
      { name: 'Columbia Asia Hospital', address: 'Kharadi (Nearby)', distance: '3.0 km', phone: '020-39898969', link: 'https://maps.google.com/?q=Columbia+Asia+Hospital+Pune' }
    ],
    'Magarpatta': [
      { name: 'Noble Hospital', address: 'Magarpatta, Pune', distance: '0.3 km', phone: '020-66285000', link: 'https://maps.google.com/?q=Noble+Hospital+Pune' },
      { name: 'Sahyadri Hospital', address: 'Magarpatta City', distance: '0.8 km', phone: '020-67213400', link: 'https://maps.google.com/?q=Sahyadri+Hospital+Pune' },
      { name: 'Villoo Poonawalla Hospital', address: 'Hadapsar', distance: '1.5 km', phone: '020-67215100', link: 'https://maps.google.com/?q=Villoo+Poonawalla+Hospital' }
    ],
    'Pimpri': [
      { name: 'Dr. D.Y. Patil Hospital', address: 'Sant Tukaram Nagar, Pimpri', distance: '0.5 km', phone: '020-27805000', link: 'https://maps.google.com/?q=DY+Patil+Hospital+Pimpri' },
      { name: 'YCM Hospital', address: 'Pimpri, Pune', distance: '1.2 km', phone: '020-67332222', link: 'https://maps.google.com/?q=YCM+Hospital+Pimpri' },
      { name: 'CitiCare Hospital', address: 'Pimpri, Pune', distance: '0.9 km', phone: '020-27422222', link: 'https://maps.google.com/?q=CitiCare+Hospital+Pimpri' }
    ],
    'Chinchwad': [
      { name: 'Aditya Birla Memorial Hospital', address: 'Chinchwad, Pune', distance: '2.5 km', phone: '020-30717500', link: 'https://maps.google.com/?q=Aditya+Birla+Hospital+Chinchwad' },
      { name: 'Lokmanya Hospital', address: 'Chinchwad, Pune', distance: '0.6 km', phone: '020-27453311', link: 'https://maps.google.com/?q=Lokmanya+Hospital+Chinchwad' },
      { name: 'Niramaya Hospital', address: 'Chinchwad, Pune', distance: '1.1 km', phone: '020-27464141', link: 'https://maps.google.com/?q=Niramaya+Hospital+Chinchwad' }
    ],
    'Nigdi': [
      { name: 'Sterling Multispeciality Hospital', address: 'Nigdi, Pune', distance: '0.8 km', phone: '020-27658888', link: 'https://maps.google.com/?q=Sterling+Hospital+Nigdi' },
      { name: 'Lokmanya Hospital', address: 'Nigdi, Pune', distance: '1.2 km', phone: '020-27657154', link: 'https://maps.google.com/?q=Lokmanya+Hospital+Nigdi' },
      { name: 'Ojas Multi Speciality Hospital', address: 'Nigdi, Pune', distance: '1.5 km', phone: '020-27653333', link: 'https://maps.google.com/?q=Ojas+Hospital+Nigdi' }
    ]
  },
  'Mumbai': {
    'Andheri': [
      { name: 'Kokilaben Dhirubhai Ambani Hospital', address: 'Rao Saheb, Achutrao Patwardhan Marg', distance: '1.2 km', phone: '022-30999999', link: 'https://maps.google.com/?q=Kokilaben+Hospital+Andheri' },
      { name: 'SevenHills Hospital', address: 'Marol, Andheri East', distance: '2.5 km', phone: '022-67676767', link: 'https://maps.google.com/?q=SevenHills+Hospital+Mumbai' },
      { name: 'CritiCare Hospital', address: 'Telli Galli, Andheri East', distance: '0.8 km', phone: '022-67756600', link: 'https://maps.google.com/?q=CritiCare+Hospital+Andheri' }
    ],
    'Bandra': [
      { name: 'Lilavati Hospital', address: 'A.S. Road, Bandra West', distance: '0.6 km', phone: '022-26751000', link: 'https://maps.google.com/?q=Lilavati+Hospital+Bandra' },
      { name: 'Bhabha Hospital', address: 'R.K. Patkar Marg, Bandra West', distance: '1.2 km', phone: '022-26422775', link: 'https://maps.google.com/?q=Bhabha+Hospital+Bandra' },
      { name: 'Holy Family Hospital', address: 'St. Andrews Road, Bandra West', distance: '0.9 km', phone: '022-26423241', link: 'https://maps.google.com/?q=Holy+Family+Hospital+Bandra' }
    ],
    'Dadar': [
      { name: 'Shushrusha Citizens Co-op Hospital', address: 'Ranade Road, Dadar West', distance: '0.4 km', phone: '022-24449161', link: 'https://maps.google.com/?q=Shushrusha+Hospital+Dadar' },
      { name: 'P.D. Hinduja Hospital', address: 'Mahim (Nearby Dadar)', distance: '1.8 km', phone: '022-24449199', link: 'https://maps.google.com/?q=Hinduja+Hospital+Mahim' },
      { name: 'KEM Hospital', address: 'Parel (Nearby Dadar)', distance: '2.2 km', phone: '022-24107000', link: 'https://maps.google.com/?q=KEM+Hospital+Mumbai' }
    ],
    'Borivali': [
      { name: 'Apex Superspeciality Hospital', address: 'Borivali West, Mumbai', distance: '0.8 km', phone: '022-28919191', link: 'https://maps.google.com/?q=Apex+Hospital+Borivali' },
      { name: 'Karuna Hospital', address: 'Borivali West, Mumbai', distance: '1.5 km', phone: '022-28941011', link: 'https://maps.google.com/?q=Karuna+Hospital+Borivali' },
      { name: 'Bhaktivedanta Hospital', address: 'Mira Road (Nearby)', distance: '4.5 km', phone: '022-28459522', link: 'https://maps.google.com/?q=Bhaktivedanta+Hospital+Mira+Road' }
    ],
    'Kurla': [
      { name: 'KB Bhabha Hospital', address: 'Kurla West, Mumbai', distance: '0.6 km', phone: '022-26500241', link: 'https://maps.google.com/?q=Bhabha+Hospital+Kurla' },
      { name: 'Kohinoor Hospital', address: 'Kurla West, Mumbai', distance: '1.2 km', phone: '022-67556755', link: 'https://maps.google.com/?q=Kohinoor+Hospital+Kurla' },
      { name: 'Habib Hospital', address: 'Kurla East, Mumbai', distance: '1.8 km', phone: '022-25221234', link: 'https://maps.google.com/?q=Habib+Hospital+Kurla' }
    ],
    'Thane': [
      { name: 'Jupiter Hospital', address: 'Eastern Express Highway, Thane', distance: '0.5 km', phone: '022-21725555', link: 'https://maps.google.com/?q=Jupiter+Hospital+Thane' },
      { name: 'Bethany Hospital', address: 'Pokhran Road, Thane West', distance: '1.2 km', phone: '022-21725111', link: 'https://maps.google.com/?q=Bethany+Hospital+Thane' },
      { name: 'Hiranandani Hospital', address: 'Ghodbunder Road, Thane', distance: '2.8 km', phone: '022-25866000', link: 'https://maps.google.com/?q=Hiranandani+Hospital+Thane' }
    ],
    'Mulund': [
      { name: 'Fortis Hospital', address: 'Mulund Goregaon Link Road', distance: '0.6 km', phone: '022-43654365', link: 'https://maps.google.com/?q=Fortis+Hospital+Mulund' },
      { name: 'Platinum Hospital', address: 'Mulund West, Mumbai', distance: '1.1 km', phone: '022-25919191', link: 'https://maps.google.com/?q=Platinum+Hospital+Mulund' },
      { name: 'Upasani Super Speciality Hospital', address: 'Mulund West', distance: '0.9 km', phone: '022-25934444', link: 'https://maps.google.com/?q=Upasani+Hospital+Mulund' }
    ],
    'Ghatkopar': [
      { name: 'Godrej Memorial Hospital', address: 'Vikhroli (Nearby Ghatkopar)', distance: '2.0 km', phone: '022-66417100', link: 'https://maps.google.com/?q=Godrej+Hospital+Vikhroli' },
      { name: 'Sarvodaya Hospital', address: 'Ghatkopar West, Mumbai', distance: '0.7 km', phone: '022-25150000', link: 'https://maps.google.com/?q=Sarvodaya+Hospital+Ghatkopar' },
      { name: 'Parakh Hospital', address: 'Ghatkopar East, Mumbai', distance: '1.1 km', phone: '022-25010000', link: 'https://maps.google.com/?q=Parakh+Hospital+Ghatkopar' }
    ],
    'Colaba': [
      { name: 'INS Ashwini', address: 'Colaba, Mumbai', distance: '0.5 km', phone: '022-22151666', link: 'https://maps.google.com/?q=INS+Ashwini+Colaba' },
      { name: 'St. Georges Hospital', address: 'Fort, Mumbai', distance: '2.2 km', phone: '022-22620242', link: 'https://maps.google.com/?q=St+George+Hospital+Mumbai' },
      { name: 'Saifee Hospital', address: 'Charni Road (Nearby)', distance: '3.5 km', phone: '022-67570111', link: 'https://maps.google.com/?q=Saifee+Hospital+Mumbai' }
    ],
    'Worli': [
      { name: 'M.A. Podar Hospital', address: 'Worli, Mumbai', distance: '0.8 km', phone: '022-24934214', link: 'https://maps.google.com/?q=Podar+Hospital+Worli' },
      { name: 'Jaslok Hospital', address: 'Pedder Road (Nearby)', distance: '2.5 km', phone: '022-66573333', link: 'https://maps.google.com/?q=Jaslok+Hospital+Mumbai' },
      { name: 'Breach Candy Hospital', address: 'Bhulabhai Desai Road', distance: '3.0 km', phone: '022-23671888', link: 'https://maps.google.com/?q=Breach+Candy+Hospital+Mumbai' }
    ],
    'Powai': [
      { name: 'Dr. L.H. Hiranandani Hospital', address: 'Powai, Mumbai', distance: '0.4 km', phone: '022-25763300', link: 'https://maps.google.com/?q=Hiranandani+Hospital+Powai' },
      { name: 'Nahar Medical Center', address: 'Powai, Mumbai', distance: '1.2 km', phone: '022-66444666', link: 'https://maps.google.com/?q=Nahar+Medical+Powai' },
      { name: 'SevenHills Hospital', address: 'Marol (Nearby)', distance: '3.5 km', phone: '022-67676767', link: 'https://maps.google.com/?q=SevenHills+Hospital+Mumbai' }
    ],
    'Malad': [
      { name: 'Tushar Hospital', address: 'Malad East, Mumbai', distance: '0.6 km', phone: '022-28822222', link: 'https://maps.google.com/?q=Tushar+Hospital+Malad' },
      { name: 'Zenith Hospital', address: 'Malad West, Mumbai', distance: '1.1 km', phone: '022-28811111', link: 'https://maps.google.com/?q=Zenith+Hospital+Malad' },
      { name: 'Life Line Hospital', address: 'Malad West, Mumbai', distance: '1.5 km', phone: '022-28828282', link: 'https://maps.google.com/?q=Life+Line+Hospital+Malad' }
    ],
    'Goregaon': [
      { name: 'Lifeline Medicare Hospital', address: 'Goregaon West, Mumbai', distance: '0.8 km', phone: '022-67751234', link: 'https://maps.google.com/?q=Lifeline+Hospital+Goregaon' },
      { name: 'SRV Hospital', address: 'Goregaon West, Mumbai', distance: '1.2 km', phone: '022-67333333', link: 'https://maps.google.com/?q=SRV+Hospital+Goregaon' },
      { name: 'Siddharth Municipal Hospital', address: 'Goregaon West', distance: '1.5 km', phone: '022-28723322', link: 'https://maps.google.com/?q=Siddharth+Hospital+Goregaon' }
    ],
    'Kandivali': [
      { name: 'Oscar Hospital', address: 'Kandivali West, Mumbai', distance: '0.5 km', phone: '022-28688888', link: 'https://maps.google.com/?q=Oscar+Hospital+Kandivali' },
      { name: 'Namaha Hospital', address: 'S.V. Road, Kandivali West', distance: '0.9 km', phone: '022-28051234', link: 'https://maps.google.com/?q=Namaha+Hospital+Kandivali' },
      { name: 'Shatabdi Hospital', address: 'Kandivali West, Mumbai', distance: '1.4 km', phone: '022-28050000', link: 'https://maps.google.com/?q=Shatabdi+Hospital+Kandivali' }
    ],
    'Chembur': [
      { name: 'Zen Multi Speciality Hospital', address: 'Chembur East, Mumbai', distance: '0.6 km', phone: '022-67556755', link: 'https://maps.google.com/?q=Zen+Hospital+Chembur' },
      { name: 'Sushrut Hospital', address: 'Chembur East, Mumbai', distance: '0.9 km', phone: '022-25265500', link: 'https://maps.google.com/?q=Sushrut+Hospital+Chembur' },
      { name: 'Surana Sethia Hospital', address: 'Chembur East, Mumbai', distance: '1.2 km', phone: '022-25211234', link: 'https://maps.google.com/?q=Surana+Hospital+Chembur' }
    ]
  },
  'Nashik': {
    'Gangapur Road': [
      { name: 'Apollo Hospital', address: 'Panchavati (Nearby Gangapur Rd)', distance: '2.5 km', phone: '0253-2513232', link: 'https://maps.google.com/?q=Apollo+Hospital+Nashik' },
      { name: 'Sahyadri Hospital', address: 'Gangapur Road, Nashik', distance: '0.8 km', phone: '0253-6691666', link: 'https://maps.google.com/?q=Sahyadri+Hospital+Nashik' },
      { name: 'Hiranandani Hospital', address: 'Gangapur Road, Nashik', distance: '1.2 km', phone: '0253-2345678', link: 'https://maps.google.com/?q=Hiranandani+Hospital+Nashik' }
    ],
    'Cidco': [
      { name: 'Wockhardt Hospital', address: 'Mumbai-Agra Highway, Cidco', distance: '0.5 km', phone: '0253-6624444', link: 'https://maps.google.com/?q=Wockhardt+Hospital+Nashik' },
      { name: 'Sushrut Hospital', address: 'Cidco, Nashik', distance: '1.1 km', phone: '0253-2391234', link: 'https://maps.google.com/?q=Sushrut+Hospital+Cidco' },
      { name: 'Nashik Multispeciality Hospital', address: 'Cidco, Nashik', distance: '1.5 km', phone: '0253-2381234', link: 'https://maps.google.com/?q=Nashik+Multispeciality+Cidco' }
    ],
    'Nashik Road': [
      { name: 'Six Sigma Hospital', address: 'Nashik Road, Nashik', distance: '0.8 km', phone: '0253-2461234', link: 'https://maps.google.com/?q=Six+Sigma+Hospital+Nashik' },
      { name: 'Jairam Hospital', address: 'Nashik Road, Nashik', distance: '1.2 km', phone: '0253-2451234', link: 'https://maps.google.com/?q=Jairam+Hospital+Nashik' },
      { name: 'Bytco Hospital', address: 'Nashik Road, Nashik', distance: '0.5 km', phone: '0253-2441234', link: 'https://maps.google.com/?q=Bytco+Hospital+Nashik' }
    ],
    'Panchavati': [
      { name: 'Civil Hospital', address: 'Panchavati, Nashik', distance: '0.6 km', phone: '0253-2571234', link: 'https://maps.google.com/?q=Civil+Hospital+Nashik' },
      { name: 'Namco Charitable Trust Hospital', address: 'Panchavati, Nashik', distance: '1.4 km', phone: '0253-2511234', link: 'https://maps.google.com/?q=Namco+Hospital+Nashik' },
      { name: 'Lifeline Hospital', address: 'Panchavati, Nashik', distance: '1.1 km', phone: '0253-2521234', link: 'https://maps.google.com/?q=Lifeline+Hospital+Panchavati' }
    ],
    'Deolali': [
      { name: 'Cantonment General Hospital', address: 'Deolali Camp, Nashik', distance: '0.5 km', phone: '0253-2491234', link: 'https://maps.google.com/?q=Cantonment+Hospital+Deolali' },
      { name: 'Sharda Hospital', address: 'Deolali, Nashik', distance: '1.2 km', phone: '0253-2481234', link: 'https://maps.google.com/?q=Sharda+Hospital+Deolali' },
      { name: 'Military Hospital', address: 'Deolali Camp, Nashik', distance: '1.5 km', phone: '0253-2471234', link: 'https://maps.google.com/?q=Military+Hospital+Deolali' }
    ],
    'Satpur': [
      { name: 'ESI Hospital', address: 'Satpur, Nashik', distance: '0.6 km', phone: '0253-2351234', link: 'https://maps.google.com/?q=ESI+Hospital+Satpur' },
      { name: 'Shatabdi Hospital', address: 'Satpur, Nashik', distance: '1.1 km', phone: '0253-2361234', link: 'https://maps.google.com/?q=Shatabdi+Hospital+Satpur' },
      { name: 'Industrial Hospital', address: 'Satpur Colony, Nashik', distance: '1.4 km', phone: '0253-2371234', link: 'https://maps.google.com/?q=Industrial+Hospital+Satpur' }
    ],
    'Ambad': [
      { name: 'Apollo Hospital', address: 'Panchavati (Nearby)', distance: '4.5 km', phone: '0253-2513232', link: 'https://maps.google.com/?q=Apollo+Hospital+Nashik' },
      { name: 'Magnum Hospital', address: 'Ambad, Nashik', distance: '1.2 km', phone: '0253-2331234', link: 'https://maps.google.com/?q=Magnum+Hospital+Ambad' },
      { name: 'Ambad Multispeciality Hospital', address: 'Ambad, Nashik', distance: '0.8 km', phone: '0253-2321234', link: 'https://maps.google.com/?q=Ambad+Hospital+Nashik' }
    ],
    'Dwarka': [
      { name: 'Suyash Hospital', address: 'Dwarka Circle, Nashik', distance: '0.4 km', phone: '0253-2591234', link: 'https://maps.google.com/?q=Suyash+Hospital+Nashik' },
      { name: 'Curie Manavata Cancer Centre', address: 'Dwarka, Nashik', distance: '0.9 km', phone: '0253-2501234', link: 'https://maps.google.com/?q=Curie+Hospital+Nashik' },
      { name: 'Nirmala Hospital', address: 'Dwarka, Nashik', distance: '1.5 km', phone: '0253-2511234', link: 'https://maps.google.com/?q=Nirmala+Hospital+Nashik' }
    ],
    'College Road': [
      { name: 'Sahyadri Hospital', address: 'College Road, Nashik', distance: '0.5 km', phone: '0253-6691666', link: 'https://maps.google.com/?q=Sahyadri+Hospital+Nashik' },
      { name: 'Lifeline Hospital', address: 'College Road, Nashik', distance: '1.1 km', phone: '0253-2581234', link: 'https://maps.google.com/?q=Lifeline+Hospital+Nashik' },
      { name: 'Sankalp Hospital', address: 'College Road, Nashik', distance: '1.4 km', phone: '0253-2571234', link: 'https://maps.google.com/?q=Sankalp+Hospital+Nashik' }
    ]
  },
  'Nagpur': {
    'Sitabuldi': [
      { name: 'Mayo Hospital (IGMCH)', address: 'Sitabuldi, Nagpur', distance: '0.6 km', phone: '0712-2725274', link: 'https://maps.google.com/?q=Mayo+Hospital+Nagpur' },
      { name: 'Care Hospital', address: 'Sitabuldi, Nagpur', distance: '1.2 km', phone: '0712-3982222', link: 'https://maps.google.com/?q=Care+Hospital+Nagpur' },
      { name: 'Lata Mangeshkar Hospital', address: 'Sitabuldi, Nagpur', distance: '1.8 km', phone: '0712-2725274', link: 'https://maps.google.com/?q=Lata+Mangeshkar+Hospital+Nagpur' }
    ],
    'Dharampeth': [
      { name: 'Wockhardt Hospital', address: 'North Ambazari Road, Dharampeth', distance: '0.5 km', phone: '0712-6624444', link: 'https://maps.google.com/?q=Wockhardt+Hospital+Nagpur' },
      { name: 'Meditrina Hospital', address: 'Ramdaspeth (Nearby)', distance: '1.5 km', phone: '0712-6669666', link: 'https://maps.google.com/?q=Meditrina+Hospital+Nagpur' },
      { name: 'Dharampeth Nursing Home', address: 'Dharampeth, Nagpur', distance: '0.8 km', phone: '0712-2521234', link: 'https://maps.google.com/?q=Dharampeth+Hospital+Nagpur' }
    ],
    'Sadar': [
      { name: 'Alexis Multi-Speciality Hospital', address: 'Mankapur (Nearby Sadar)', distance: '2.5 km', phone: '0712-7120000', link: 'https://maps.google.com/?q=Alexis+Hospital+Nagpur' },
      { name: 'Kingsway Hospital', address: 'Near Kasturchand Park, Sadar', distance: '1.2 km', phone: '0712-6789000', link: 'https://maps.google.com/?q=Kingsway+Hospital+Nagpur' },
      { name: 'Mure Memorial Hospital', address: 'Sadar, Nagpur', distance: '0.9 km', phone: '0712-2522123', link: 'https://maps.google.com/?q=Mure+Hospital+Nagpur' }
    ],
    'Gandhibagh': [
      { name: 'Indira Gandhi Govt Medical College', address: 'Gandhibagh, Nagpur', distance: '0.6 km', phone: '0712-2725274', link: 'https://maps.google.com/?q=IGGMC+Hospital+Nagpur' },
      { name: 'Mayo Hospital', address: 'Gandhibagh, Nagpur', distance: '1.4 km', phone: '0712-2725274', link: 'https://maps.google.com/?q=Mayo+Hospital+Nagpur' },
      { name: 'Matru Seva Sangh Hospital', address: 'Gandhibagh, Nagpur', distance: '1.1 km', phone: '0712-2725274', link: 'https://maps.google.com/?q=Matru+Seva+Sangh+Nagpur' }
    ],
    'Hingna': [
      { name: 'Lata Mangeshkar Hospital', address: 'Hingna Road, Nagpur', distance: '0.5 km', phone: '0712-2800400', link: 'https://maps.google.com/?q=Lata+Mangeshkar+Hospital+Hingna' },
      { name: 'Shalinitai Meghe Hospital', address: 'Wanadongri, Hingna', distance: '1.2 km', phone: '0712-2800500', link: 'https://maps.google.com/?q=Shalinitai+Meghe+Hospital' },
      { name: 'Hingna Rural Hospital', address: 'Hingna, Nagpur', distance: '1.5 km', phone: '0712-2800600', link: 'https://maps.google.com/?q=Hingna+Rural+Hospital' }
    ],
    'Wardha Road': [
      { name: 'Orange City Hospital', address: 'Wardha Road, Nagpur', distance: '0.6 km', phone: '0712-6634800', link: 'https://maps.google.com/?q=Orange+City+Hospital+Nagpur' },
      { name: 'Radhakrishna Hospital', address: 'Wardha Road, Nagpur', distance: '1.1 km', phone: '0712-2234567', link: 'https://maps.google.com/?q=Radhakrishna+Hospital+Nagpur' },
      { name: 'Sunflower Hospital', address: 'Wardha Road, Nagpur', distance: '1.4 km', phone: '0712-2244567', link: 'https://maps.google.com/?q=Sunflower+Hospital+Nagpur' }
    ],
    'Manish Nagar': [
      { name: 'Viveka Hospital', address: 'Manish Nagar, Nagpur', distance: '0.8 km', phone: '0712-2781111', link: 'https://maps.google.com/?q=Viveka+Hospital+Nagpur' },
      { name: 'Neuron Hospital', address: 'Manish Nagar, Nagpur', distance: '1.2 km', phone: '0712-2782222', link: 'https://maps.google.com/?q=Neuron+Hospital+Nagpur' },
      { name: 'SevenStar Hospital', address: 'Manish Nagar, Nagpur', distance: '1.5 km', phone: '0712-2783333', link: 'https://maps.google.com/?q=SevenStar+Hospital+Nagpur' }
    ],
    'Laxmi Nagar': [
      { name: 'Arneja Heart Institute', address: 'Laxmi Nagar, Nagpur', distance: '0.4 km', phone: '0712-2224444', link: 'https://maps.google.com/?q=Arneja+Hospital+Nagpur' },
      { name: 'Suretech Hospital', address: 'Laxmi Nagar, Nagpur', distance: '0.9 km', phone: '0712-2234444', link: 'https://maps.google.com/?q=Suretech+Hospital+Nagpur' },
      { name: 'Life Line Hospital', address: 'Laxmi Nagar, Nagpur', distance: '1.5 km', phone: '0712-2244444', link: 'https://maps.google.com/?q=Life+Line+Hospital+Nagpur' }
    ],
    'Pratap Nagar': [
      { name: 'Orange City Hospital', address: 'Nearby Pratap Nagar', distance: '1.5 km', phone: '0712-6634800', link: 'https://maps.google.com/?q=Orange+City+Hospital+Nagpur' },
      { name: 'Sengupta Hospital', address: 'Pratap Nagar, Nagpur', distance: '0.6 km', phone: '0712-2281234', link: 'https://maps.google.com/?q=Sengupta+Hospital+Nagpur' },
      { name: 'Pratap Nagar Multispeciality', address: 'Nagpur', distance: '1.1 km', phone: '0712-2291234', link: 'https://maps.google.com/?q=Pratap+Nagar+Hospital' }
    ]
  },
  'Aurangabad': {
    'Cidco': [
      { name: 'MGM Hospital', address: 'Cidco, N-6, Aurangabad', distance: '0.5 km', phone: '0240-6601100', link: 'https://maps.google.com/?q=MGM+Hospital+Aurangabad' },
      { name: 'United CIIGMA Hospital', address: 'Varad Ganesh Rd, Cidco', distance: '1.2 km', phone: '0240-6611111', link: 'https://maps.google.com/?q=United+CIIGMA+Hospital' },
      { name: 'Chaitanya Hospital', address: 'Cidco, Aurangabad', distance: '0.8 km', phone: '0240-2481234', link: 'https://maps.google.com/?q=Chaitanya+Hospital+Aurangabad' }
    ],
    'Garkheda': [
      { name: 'Seth Nandlal Dhoot Hospital', address: 'Chikhalthana (Nearby)', distance: '2.5 km', phone: '0240-2489001', link: 'https://maps.google.com/?q=Dhoot+Hospital+Aurangabad' },
      { name: 'Kamalnayan Bajaj Hospital', address: 'Beed Bypass, Garkheda', distance: '1.5 km', phone: '0240-2377999', link: 'https://maps.google.com/?q=Bajaj+Hospital+Aurangabad' },
      { name: 'Lifeline Hospital', address: 'Garkheda, Aurangabad', distance: '0.9 km', phone: '0240-2471234', link: 'https://maps.google.com/?q=Lifeline+Hospital+Aurangabad' }
    ],
    'Osmanpura': [
      { name: 'Dr. Hedgewar Hospital', address: 'Gajanan Mandir Rd, Osmanpura', distance: '0.6 km', phone: '0240-2331234', link: 'https://maps.google.com/?q=Hedgewar+Hospital+Aurangabad' },
      { name: 'Apex Hospital', address: 'Osmanpura, Aurangabad', distance: '1.1 km', phone: '0240-2341234', link: 'https://maps.google.com/?q=Apex+Hospital+Aurangabad' },
      { name: 'Civil Hospital', address: 'Nearby Osmanpura', distance: '1.5 km', phone: '0240-2351234', link: 'https://maps.google.com/?q=Civil+Hospital+Aurangabad' }
    ],
    'Cantonment': [
      { name: 'Cantonment General Hospital', address: 'Aurangabad Cantonment', distance: '0.5 km', phone: '0240-2371234', link: 'https://maps.google.com/?q=Cantonment+Hospital+Aurangabad' },
      { name: 'Sigma Hospital', address: 'Nearby Cantonment', distance: '1.2 km', phone: '0240-6622222', link: 'https://maps.google.com/?q=Sigma+Hospital+Aurangabad' },
      { name: 'Military Hospital', address: 'Cantonment, Aurangabad', distance: '1.5 km', phone: '0240-2381234', link: 'https://maps.google.com/?q=Military+Hospital+Aurangabad' }
    ],
    'Waluj': [
      { name: 'ESI Hospital', address: 'Waluj MIDC, Aurangabad', distance: '0.6 km', phone: '0240-2551234', link: 'https://maps.google.com/?q=ESI+Hospital+Waluj' },
      { name: 'Orchid Hospital', address: 'Waluj, Aurangabad', distance: '1.1 km', phone: '0240-2561234', link: 'https://maps.google.com/?q=Orchid+Hospital+Waluj' },
      { name: 'Waluj Rural Hospital', address: 'MIDC Waluj', distance: '1.4 km', phone: '0240-2571234', link: 'https://maps.google.com/?q=Waluj+Rural+Hospital' }
    ],
    'Ulkanagari': [
      { name: 'CIIGMA Hospital', address: 'Ulkanagari, Aurangabad', distance: '0.4 km', phone: '0240-6611111', link: 'https://maps.google.com/?q=CIIGMA+Hospital+Aurangabad' },
      { name: 'Kodlikeri Eye Hospital', address: 'Ulkanagari, Aurangabad', distance: '0.9 km', phone: '0240-2481234', link: 'https://maps.google.com/?q=Kodlikeri+Hospital+Aurangabad' },
      { name: 'Sushrut Hospital', address: 'Ulkanagari, Aurangabad', distance: '1.5 km', phone: '0240-2491234', link: 'https://maps.google.com/?q=Sushrut+Hospital+Aurangabad' }
    ],
    'Bajajnagar': [
      { name: 'Orchid Hospital', address: 'Bajajnagar, Aurangabad', distance: '0.8 km', phone: '0240-2551234', link: 'https://maps.google.com/?q=Orchid+Hospital+Bajajnagar' },
      { name: 'Waluj Multispeciality', address: 'Bajajnagar, Aurangabad', distance: '1.2 km', phone: '0240-2561234', link: 'https://maps.google.com/?q=Waluj+Hospital+Aurangabad' },
      { name: 'Apex Hospital Waluj', address: 'Bajajnagar, Aurangabad', distance: '1.5 km', phone: '0240-2571234', link: 'https://maps.google.com/?q=Apex+Hospital+Waluj' }
    ]
  },
  'Solapur': {
    'Hotgi Road': [
      { name: 'Ashwini Sahakari Rugnalaya', address: 'Hotgi Road, Solapur', distance: '0.6 km', phone: '0217-2601111', link: 'https://maps.google.com/?q=Ashwini+Hospital+Solapur' },
      { name: 'Markandey Solapur Sahakari', address: 'Hotgi Road, Solapur', distance: '1.1 km', phone: '0217-2311234', link: 'https://maps.google.com/?q=Markandey+Hospital+Solapur' },
      { name: 'Dhanraj Hospital', address: 'Hotgi Road, Solapur', distance: '1.4 km', phone: '0217-2321234', link: 'https://maps.google.com/?q=Dhanraj+Hospital+Solapur' }
    ],
    'Vijapur Road': [
      { name: 'Solapur Civil Hospital', address: 'Vijapur Road (Nearby)', distance: '2.5 km', phone: '0217-2311234', link: 'https://maps.google.com/?q=Civil+Hospital+Solapur' },
      { name: 'Siddheshwar Hospital', address: 'Vijapur Road, Solapur', distance: '0.8 km', phone: '0217-2331234', link: 'https://maps.google.com/?q=Siddheshwar+Hospital+Solapur' },
      { name: 'Lotus Hospital', address: 'Vijapur Road, Solapur', distance: '1.2 km', phone: '0217-2341234', link: 'https://maps.google.com/?q=Lotus+Hospital+Solapur' }
    ],
    'Akkalkot Road': [
      { name: 'Dhanraj Hospital', address: 'Akkalkot Road, Solapur', distance: '0.5 km', phone: '0217-2351234', link: 'https://maps.google.com/?q=Dhanraj+Hospital+Solapur' },
      { name: 'Lotus Hospital', address: 'Akkalkot Road, Solapur', distance: '1.1 km', phone: '0217-2361234', link: 'https://maps.google.com/?q=Lotus+Hospital+Solapur' },
      { name: 'Sangmeshwar Hospital', address: 'Akkalkot Road, Solapur', distance: '1.4 km', phone: '0217-2371234', link: 'https://maps.google.com/?q=Sangmeshwar+Hospital+Solapur' }
    ],
    'Sangavi': [
      { name: 'Dr. V.M. Govt Medical College', address: 'Sangavi, Solapur', distance: '0.6 km', phone: '0217-2311234', link: 'https://maps.google.com/?q=VM+Medical+College+Solapur' },
      { name: 'N.M. Wadia Hospital', address: 'Sangavi, Solapur', distance: '1.2 km', phone: '0217-2381234', link: 'https://maps.google.com/?q=Wadia+Hospital+Solapur' },
      { name: 'Sangavi Multispeciality', address: 'Solapur', distance: '1.5 km', phone: '0217-2391234', link: 'https://maps.google.com/?q=Sangavi+Hospital+Solapur' }
    ],
    'Murarji Peth': [
      { name: 'Solapur Civil Hospital', address: 'Murarji Peth, Solapur', distance: '0.4 km', phone: '0217-2311234', link: 'https://maps.google.com/?q=Civil+Hospital+Solapur' },
      { name: 'Dhanraj Hospital', address: 'Nearby Murarji Peth', distance: '0.9 km', phone: '0217-2321234', link: 'https://maps.google.com/?q=Dhanraj+Hospital+Solapur' },
      { name: 'Yashodhara Hospital', address: 'Murarji Peth, Solapur', distance: '1.1 km', phone: '0217-2331234', link: 'https://maps.google.com/?q=Yashodhara+Hospital+Solapur' }
    ]
  },
  'Kolhapur': {
    'Rajarampuri': [
      { name: 'Aster Aadhar Hospital', address: 'Rajarampuri, Kolhapur', distance: '0.5 km', phone: '0231-6699999', link: 'https://maps.google.com/?q=Aster+Aadhar+Hospital+Kolhapur' },
      { name: 'Apple Saraswati Hospital', address: 'Rajarampuri, Kolhapur', distance: '1.1 km', phone: '0231-2661234', link: 'https://maps.google.com/?q=Apple+Hospital+Kolhapur' },
      { name: 'Sidhhivinaayak Hospital', address: 'Rajarampuri, Kolhapur', distance: '0.8 km', phone: '0231-2521234', link: 'https://maps.google.com/?q=Siddhivinayak+Hospital+Kolhapur' }
    ],
    'Shivaji Park': [
      { name: 'Civil Hospital (CPR)', address: 'Shivaji Park, Kolhapur', distance: '0.4 km', phone: '0231-2641234', link: 'https://maps.google.com/?q=CPR+Hospital+Kolhapur' },
      { name: 'Aster Aadhar Hospital', address: 'Nearby Shivaji Park', distance: '1.5 km', phone: '0231-6699999', link: 'https://maps.google.com/?q=Aster+Aadhar+Hospital+Kolhapur' },
      { name: 'Kolhapur Cancer Centre', address: 'Shivaji Park (Nearby)', distance: '2.2 km', phone: '0231-2651234', link: 'https://maps.google.com/?q=Kolhapur+Cancer+Centre' }
    ],
    'Kasaba Bawada': [
      { name: 'D.Y. Patil Hospital', address: 'Kasaba Bawada, Kolhapur', distance: '0.6 km', phone: '0231-2601234', link: 'https://maps.google.com/?q=DY+Patil+Hospital+Kolhapur' },
      { name: 'Aster Aadhar Hospital', address: 'Nearby Kasaba Bawada', distance: '2.5 km', phone: '0231-6699999', link: 'https://maps.google.com/?q=Aster+Aadhar+Hospital+Kolhapur' },
      { name: 'Savree Multispeciality', address: 'Kasaba Bawada, Kolhapur', distance: '1.2 km', phone: '0231-2611234', link: 'https://maps.google.com/?q=Savree+Hospital+Kolhapur' }
    ],
    'Tarabai Park': [
      { name: 'Diamond Hospital', address: 'Tarabai Park, Kolhapur', distance: '0.5 km', phone: '0231-2621234', link: 'https://maps.google.com/?q=Diamond+Hospital+Kolhapur' },
      { name: 'Radiant Super Speciality', address: 'Tarabai Park, Kolhapur', distance: '0.9 km', phone: '0231-2631234', link: 'https://maps.google.com/?q=Radiant+Hospital+Kolhapur' },
      { name: 'Shivaji Park Civil', address: 'Nearby', distance: '1.8 km', phone: '0231-2641234', link: 'https://maps.google.com/?q=CPR+Hospital+Kolhapur' }
    ],
    'Shahupuri': [
      { name: 'Swastik Hospital', address: 'Shahupuri, Kolhapur', distance: '0.6 km', phone: '0231-2651234', link: 'https://maps.google.com/?q=Swastik+Hospital+Kolhapur' },
      { name: 'Sidhhivinaayak Hospital', address: 'Nearby Shahupuri', distance: '1.2 km', phone: '0231-2521234', link: 'https://maps.google.com/?q=Siddhivinayak+Hospital+Kolhapur' },
      { name: 'Kolhapur Multispeciality', address: 'Shahupuri, Kolhapur', distance: '1.5 km', phone: '0231-2661234', link: 'https://maps.google.com/?q=Kolhapur+Hospital' }
    ]
  },
  'Satara': {
    'Satara City': [
      { name: 'Civil Hospital Satara', address: 'Satara City, Maharashtra', distance: '0.5 km', phone: '02162-231234', link: 'https://maps.google.com/?q=Civil+Hospital+Satara' },
      { name: 'Pratibha Hospital', address: 'Satara City, Maharashtra', distance: '1.1 km', phone: '02162-232234', link: 'https://maps.google.com/?q=Pratibha+Hospital+Satara' },
      { name: 'Sanjeevan Hospital', address: 'Satara City, Maharashtra', distance: '0.8 km', phone: '02162-233234', link: 'https://maps.google.com/?q=Sanjeevan+Hospital+Satara' }
    ],
    'Koregaon': [
      { name: 'Koregaon Hospital', address: 'Koregaon, Satara', distance: '0.6 km', phone: '02162-241234', link: 'https://maps.google.com/?q=Koregaon+Hospital+Satara' },
      { name: 'Rural Hospital Koregaon', address: 'Koregaon, Satara', distance: '1.2 km', phone: '02162-242234', link: 'https://maps.google.com/?q=Rural+Hospital+Koregaon' },
      { name: 'Siddharth Hospital', address: 'Koregaon, Satara', distance: '1.5 km', phone: '02162-243234', link: 'https://maps.google.com/?q=Siddharth+Hospital+Koregaon' }
    ],
    'Karad': [
      { name: 'Krishna Hospital', address: 'Karad, Satara', distance: '0.8 km', phone: '02164-241234', link: 'https://maps.google.com/?q=Krishna+Hospital+Karad' },
      { name: 'Sahyadri Hospital', address: 'Karad, Satara', distance: '1.2 km', phone: '02164-242234', link: 'https://maps.google.com/?q=Sahyadri+Hospital+Karad' },
      { name: 'Prasad Hospital', address: 'Karad, Satara', distance: '0.5 km', phone: '02164-243234', link: 'https://maps.google.com/?q=Prasad+Hospital+Karad' }
    ],
    'Panchgani': [
      { name: 'Bel-Air Hospital', address: 'Panchgani, Satara', distance: '0.9 km', phone: '02168-241234', link: 'https://maps.google.com/?q=Bel-Air+Hospital+Panchgani' },
      { name: 'Sanjeevan Hospital', address: 'Panchgani, Satara', distance: '1.5 km', phone: '02168-242234', link: 'https://maps.google.com/?q=Sanjeevan+Hospital+Panchgani' },
      { name: 'Municipal Hospital', address: 'Panchgani, Satara', distance: '0.6 km', phone: '02168-243234', link: 'https://maps.google.com/?q=Municipal+Hospital+Panchgani' }
    ],
    'Wai': [
      { name: 'Mission Hospital Wai', address: 'Wai, Satara', distance: '0.5 km', phone: '02167-241234', link: 'https://maps.google.com/?q=Mission+Hospital+Wai' },
      { name: 'Rural Hospital Wai', address: 'Wai, Satara', distance: '1.2 km', phone: '02167-242234', link: 'https://maps.google.com/?q=Rural+Hospital+Wai' },
      { name: 'Surya Hospital', address: 'Wai, Satara', distance: '1.1 km', phone: '02167-243234', link: 'https://maps.google.com/?q=Surya+Hospital+Wai' }
    ]
  },
  'Ahmednagar': {
    'Savedi': [
      { name: 'Maxcare Hospital', address: 'Savedi Road, Ahmednagar', distance: '0.6 km', phone: '0241-2411234', link: 'https://maps.google.com/?q=Maxcare+Hospital+Ahmednagar' },
      { name: 'Noble Hospital', address: 'Savedi, Ahmednagar', distance: '1.1 km', phone: '0241-2421234', link: 'https://maps.google.com/?q=Noble+Hospital+Ahmednagar' },
      { name: 'Siddharth Hospital', address: 'Savedi, Ahmednagar', distance: '1.4 km', phone: '0241-2431234', link: 'https://maps.google.com/?q=Siddharth+Hospital+Ahmednagar' }
    ],
    'Kedgaon': [
      { name: 'Anandrishiji Hospital', address: 'Kedgaon, Ahmednagar', distance: '0.8 km', phone: '0241-2311234', link: 'https://maps.google.com/?q=Anandrishiji+Hospital+Ahmednagar' },
      { name: 'Civil Hospital', address: 'Ahmednagar City (Nearby)', distance: '2.5 km', phone: '0241-2321234', link: 'https://maps.google.com/?q=Civil+Hospital+Ahmednagar' },
      { name: 'Kedgaon Multispeciality', address: 'Ahmednagar', distance: '1.2 km', phone: '0241-2331234', link: 'https://maps.google.com/?q=Kedgaon+Hospital' }
    ],
    'Bhingar': [
      { name: 'Military Hospital', address: 'Bhingar Cantonment', distance: '0.5 km', phone: '0241-2341234', link: 'https://maps.google.com/?q=Military+Hospital+Bhingar' },
      { name: 'Cantonment General Hospital', address: 'Bhingar, Ahmednagar', distance: '1.2 km', phone: '0241-2351234', link: 'https://maps.google.com/?q=Cantonment+Hospital+Bhingar' },
      { name: 'Bhingar Rural Hospital', address: 'Ahmednagar', distance: '1.5 km', phone: '0241-2361234', link: 'https://maps.google.com/?q=Bhingar+Rural+Hospital' }
    ],
    'Rahata': [
      { name: 'Shirdi Sai Baba Hospital', address: 'Rahata, Ahmednagar', distance: '2.5 km', phone: '02423-231234', link: 'https://maps.google.com/?q=Sai+Baba+Hospital+Rahata' },
      { name: 'Dr. Vitthalrao Vikhe Patil Hospital', address: 'Rahata, Ahmednagar', distance: '1.2 km', phone: '02423-232234', link: 'https://maps.google.com/?q=Vikhe+Patil+Hospital+Rahata' },
      { name: 'Rahata Rural Hospital', address: 'Ahmednagar', distance: '0.8 km', phone: '02423-233234', link: 'https://maps.google.com/?q=Rahata+Rural+Hospital' }
    ],
    'Shirdi': [
      { name: 'Sai Baba Super Speciality Hospital', address: 'Shirdi, Ahmednagar', distance: '0.5 km', phone: '02423-258666', link: 'https://maps.google.com/?q=Sai+Baba+Hospital+Shirdi' },
      { name: 'Sainath Hospital', address: 'Shirdi, Ahmednagar', distance: '1.1 km', phone: '02423-258555', link: 'https://maps.google.com/?q=Sainath+Hospital+Shirdi' },
      { name: 'Civil Hospital Shirdi', address: 'Ahmednagar', distance: '1.4 km', phone: '02423-258444', link: 'https://maps.google.com/?q=Civil+Hospital+Shirdi' }
    ]
  },
  'Navi Mumbai': {
    'Vashi': [
      { name: 'Fortis Hiranandani Hospital', address: 'Mini Seashore Road, Vashi', distance: '0.6 km', phone: '022-67676666', link: 'https://maps.google.com/?q=Fortis+Hospital+Vashi' },
      { name: 'MGM Hospital', address: 'Vashi, Navi Mumbai', distance: '1.2 km', phone: '022-27822222', link: 'https://maps.google.com/?q=MGM+Hospital+Vashi' },
      { name: 'NMMC Hospital', address: 'Sector 10, Vashi', distance: '0.9 km', phone: '022-27888888', link: 'https://maps.google.com/?q=NMMC+Hospital+Vashi' }
    ],
    'Kharghar': [
      { name: 'MGM Hospital', address: 'Kharghar, Navi Mumbai', distance: '0.8 km', phone: '022-27747777', link: 'https://maps.google.com/?q=MGM+Hospital+Kharghar' },
      { name: 'Motherhood Hospital', address: 'Sector 7, Kharghar', distance: '1.4 km', phone: '022-67891234', link: 'https://maps.google.com/?q=Motherhood+Hospital+Kharghar' },
      { name: 'Tata Memorial Centre', address: 'Kharghar, Navi Mumbai', distance: '2.5 km', phone: '022-27405000', link: 'https://maps.google.com/?q=Tata+Memorial+Kharghar' }
    ],
    'Belapur': [
      { name: 'Apollo Hospital', address: 'CBD Belapur, Navi Mumbai', distance: '0.5 km', phone: '022-33503350', link: 'https://maps.google.com/?q=Apollo+Hospital+Belapur' },
      { name: 'MGM Hospital', address: 'CBD Belapur, Navi Mumbai', distance: '1.1 km', phone: '022-27572222', link: 'https://maps.google.com/?q=MGM+Hospital+Belapur' },
      { name: 'Acharya Shri Nanesh Hospital', address: 'Belapur, Navi Mumbai', distance: '1.5 km', phone: '022-27571111', link: 'https://maps.google.com/?q=Nanesh+Hospital+Belapur' }
    ],
    'Airoli': [
      { name: 'Indravati Hospital', address: 'Airoli, Navi Mumbai', distance: '0.6 km', phone: '022-27791234', link: 'https://maps.google.com/?q=Indravati+Hospital+Airoli' },
      { name: 'Cloudnine Hospital', address: 'Airoli, Navi Mumbai', distance: '1.2 km', phone: '022-67994100', link: 'https://maps.google.com/?q=Cloudnine+Hospital+Airoli' },
      { name: 'Airoli Superspeciality', address: 'Navi Mumbai', distance: '1.5 km', phone: '022-27792222', link: 'https://maps.google.com/?q=Airoli+Hospital' }
    ],
    'Nerul': [
      { name: 'Terna Hospital', address: 'Nerul, Navi Mumbai', distance: '0.5 km', phone: '022-27732222', link: 'https://maps.google.com/?q=Terna+Hospital+Nerul' },
      { name: 'Dr. D.Y. Patil Hospital', address: 'Sector 5, Nerul', distance: '1.1 km', phone: '022-27735901', link: 'https://maps.google.com/?q=DY+Patil+Hospital+Nerul' },
      { name: 'NMMC Hospital Nerul', address: 'Navi Mumbai', distance: '1.4 km', phone: '022-27702222', link: 'https://maps.google.com/?q=NMMC+Hospital+Nerul' }
    ],
    'Panvel': [
      { name: 'Lifeline Hospital', address: 'Panvel, Navi Mumbai', distance: '0.8 km', phone: '022-27451111', link: 'https://maps.google.com/?q=Lifeline+Hospital+Panvel' },
      { name: 'Gandhi Hospital', address: 'Panvel, Navi Mumbai', distance: '1.2 km', phone: '022-27452222', link: 'https://maps.google.com/?q=Gandhi+Hospital+Panvel' },
      { name: 'MGM Hospital Panvel', address: 'Navi Mumbai', distance: '1.8 km', phone: '022-27453333', link: 'https://maps.google.com/?q=MGM+Hospital+Panvel' }
    ],
    'Ulwe': [
      { name: 'Apollo Hospital (Nearby)', address: 'Belapur (Nearby)', distance: '4.5 km', phone: '022-33503350', link: 'https://maps.google.com/?q=Apollo+Hospital+Belapur' },
      { name: 'Panvel Hospital', address: 'Panvel (Nearby)', distance: '5.2 km', phone: '022-27451111', link: 'https://maps.google.com/?q=Lifeline+Hospital+Panvel' },
      { name: 'Ulwe Multispeciality', address: 'Ulwe, Navi Mumbai', distance: '1.2 km', phone: '022-27454444', link: 'https://maps.google.com/?q=Ulwe+Hospital' }
    ],
    'Kalamboli': [
      { name: 'MGM Hospital', address: 'Kalamboli, Navi Mumbai', distance: '0.6 km', phone: '022-27422222', link: 'https://maps.google.com/?q=MGM+Hospital+Kalamboli' },
      { name: 'MGM Medical College', address: 'Kalamboli, Navi Mumbai', distance: '1.1 km', phone: '022-27423333', link: 'https://maps.google.com/?q=MGM+College+Kalamboli' },
      { name: 'Rural Hospital Kalamboli', address: 'Navi Mumbai', distance: '1.5 km', phone: '022-27424444', link: 'https://maps.google.com/?q=Kalamboli+Hospital' }
    ]
  }
};

const SOSPage = () => {
  const { speak, language } = useAppContext();
  const [city, setCity] = useState('Pune');
  const [area, setArea] = useState('Bibewadi');
  const [searchQuery, setSearchQuery] = useState('');

  // Handle city change to reset area to first available in new city
  const handleCityChange = (newCity) => {
    setCity(newCity);
    const availableAreas = Object.keys(HOSPITAL_DATA[newCity] || {});
    if (availableAreas.length > 0) {
      setArea(availableAreas[0]);
      const msg = language === 'hi' ? `${newCity} शहर चुना गया है।` : 
                  language === 'mr' ? `${newCity} शहर निवडले आहे.` : 
                  `City changed to ${newCity}.`;
      speak(msg);
    }
  };

  const handleAreaChange = (newArea) => {
    setArea(newArea);
    const msg = language === 'hi' ? `${newArea} इलाका चुना गया है।` : 
                language === 'mr' ? `${newArea} परिसर निवडला आहे.` : 
                `Area changed to ${newArea}.`;
    speak(msg);
  };

  const hospitals = useMemo(() => {
    const cityData = HOSPITAL_DATA[city] || {};
    return (cityData[area] || []).filter(h => 
      h.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      h.address.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [city, area, searchQuery]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 md:py-12">
      {/* Red Emergency Header */}
      <div className="bg-gradient-to-br from-red-600 to-red-700 rounded-[3rem] p-8 md:p-16 text-white shadow-2xl shadow-red-500/30 text-center relative overflow-hidden mb-12 border-b-8 border-red-800">
        <motion.div 
          animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.1, 0.3] }}
          transition={{ repeat: Infinity, duration: 3 }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-white rounded-full blur-[120px] z-0"
        />
        
        <div className="relative z-10">
          <motion.div 
            initial={{ scale: 0 }} 
            animate={{ scale: 1 }} 
            className="w-20 h-20 bg-white/20 backdrop-blur-xl rounded-[2rem] flex items-center justify-center mx-auto mb-8 border-2 border-white/30"
          >
            <AlertTriangle size={40} className="text-white" />
          </motion.div>
          
          <h1 className="text-4xl md:text-6xl font-black mb-6 tracking-tight italic uppercase">Emergency SOS</h1>
          <p className="text-red-100 text-lg md:text-xl mb-10 max-w-2xl mx-auto font-bold opacity-90">
            Immediate assistance for medication side effects or life-threatening reactions.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button onClick={() => window.location.href = 'tel:112'} className="group w-full sm:w-auto bg-white text-red-600 font-black text-2xl px-12 py-6 rounded-3xl shadow-2xl hover:bg-red-50 transition-all flex items-center justify-center gap-4 active:scale-95">
              <PhoneCall size={32} /> CALL 112
            </button>
            <button onClick={() => window.location.href = 'tel:108'} className="group w-full sm:w-auto bg-red-900/40 backdrop-blur-md text-white border-2 border-white/30 font-black text-2xl px-12 py-6 rounded-3xl shadow-2xl hover:bg-red-900/60 transition-all flex items-center justify-center gap-4 active:scale-95">
              <Activity size={32} /> AMBULANCE (108)
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left: Location Selectors & Search */}
        <div className="space-y-8">
          <div className="bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] shadow-xl border border-slate-100 dark:border-slate-800">
            <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-8 flex items-center gap-3">
              <MapPin className="text-red-600" /> Select Your Location
            </h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Select City</label>
                <div className="relative">
                  <select 
                    value={city} 
                    onChange={(e) => handleCityChange(e.target.value)}
                    className="w-full pl-4 pr-10 py-4 bg-slate-50 dark:bg-slate-800 rounded-2xl font-bold border-2 border-transparent focus:border-red-500 outline-none transition-all appearance-none text-slate-800 dark:text-white"
                  >
                    {Object.keys(HOSPITAL_DATA).map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                  <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Select Area / Locality</label>
                <div className="relative">
                  <select 
                    value={area} 
                    onChange={(e) => handleAreaChange(e.target.value)}
                    className="w-full pl-4 pr-10 py-4 bg-slate-50 dark:bg-slate-800 rounded-2xl font-bold border-2 border-transparent focus:border-red-500 outline-none transition-all appearance-none text-slate-800 dark:text-white"
                  >
                    {Object.keys(HOSPITAL_DATA[city] || {}).map(a => <option key={a} value={a}>{a}</option>)}
                  </select>
                  <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                </div>
              </div>
            </div>

            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" 
                placeholder="Search hospitals in this area..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-slate-800 rounded-2xl font-bold border-2 border-transparent focus:border-red-500 outline-none transition-all text-slate-800 dark:text-white"
              />
            </div>
          </div>

          <div className="bg-slate-900 p-8 rounded-[2.5rem] shadow-2xl relative overflow-hidden border-b-8 border-indigo-600">
            <div className="absolute top-0 right-0 p-8 opacity-10 rotate-12">
              <PhoneCall size={100} className="text-white" />
            </div>
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white"><Phone size={20} /></div>
                <h3 className="text-xl font-black text-white">Poison Control (India)</h3>
              </div>
              <p className="text-slate-400 font-bold mb-6 text-sm">Nationwide 24/7 expert medical advice for poisonings.</p>
              <div className="flex items-center gap-6">
                <p className="text-4xl font-black text-white tracking-tighter">1800-11-6117</p>
                <button onClick={() => window.location.href = 'tel:1800-11-6117'} className="px-8 py-3 bg-indigo-600 text-white rounded-xl font-black text-xs shadow-xl">CALL NOW</button>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Hospital List */}
        <div className="space-y-4 max-h-[700px] overflow-y-auto pr-2 custom-scrollbar">
          <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-2 flex items-center gap-3 ml-2">
            <HospitalIcon className="text-red-500" /> Nearby Assistance
          </h2>
          
          <AnimatePresence mode="popLayout">
            {hospitals.map((h, i) => (
              <motion.div 
                key={h.name + i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: i * 0.05 }}
                className="group bg-white dark:bg-slate-900 p-6 rounded-[2rem] shadow-lg hover:shadow-2xl border-2 border-transparent hover:border-red-500/20 transition-all"
              >
                <div className="flex items-start gap-6">
                  <div className="w-16 h-16 bg-red-50 dark:bg-red-900/20 rounded-2xl flex items-center justify-center text-red-600 flex-shrink-0 group-hover:bg-red-600 group-hover:text-white transition-colors">
                    <HospitalIcon size={32} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start mb-1">
                      <h3 className="text-xl font-black text-slate-800 dark:text-white truncate">{h.name}</h3>
                      <span className="text-xs font-black px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-full text-slate-500 flex-shrink-0">{h.distance}</span>
                    </div>
                    <p className="text-slate-500 dark:text-slate-400 text-sm font-bold mb-4 line-clamp-1">{h.address}</p>
                    <div className="flex flex-wrap gap-2">
                      <button onClick={() => {
                        const msg = language === 'hi' ? `${h.name}, पता: ${h.address}, फोन: ${h.phone}` :
                                    language === 'mr' ? `${h.name}, पत्ता: ${h.address}, फोन: ${h.phone}` :
                                    `${h.name}, Address: ${h.address}, Phone: ${h.phone}`;
                        speak(msg);
                      }} className="flex items-center gap-2 px-6 py-2.5 bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 rounded-xl text-xs font-black transition-all active:scale-95">
                        <Volume2 size={14} /> HEAR
                      </button>
                      <button onClick={() => window.open(h.link, '_blank')} className="flex items-center gap-2 px-6 py-2.5 bg-slate-900 text-white dark:bg-white dark:text-slate-900 rounded-xl text-xs font-black shadow-lg active:scale-95 transition-all">
                        <Navigation size={14} /> GET DIRECTIONS
                      </button>
                      <button onClick={() => window.location.href = `tel:${h.phone}`} className="flex items-center gap-2 px-6 py-2.5 bg-white dark:bg-slate-800 text-slate-800 dark:text-white border-2 border-slate-100 dark:border-slate-700 rounded-xl text-xs font-black hover:border-red-500 transition-all active:scale-95">
                        <Phone size={14} /> {h.phone}
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {hospitals.length === 0 && (
            <div className="text-center py-20 bg-slate-50 dark:bg-slate-800 rounded-[3rem] border-4 border-dashed border-slate-100 dark:border-slate-700">
              <Search size={48} className="mx-auto mb-4 text-slate-200" />
              <p className="font-black text-slate-400">No hospitals match your search.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SOSPage;
