import { MapContainer, TileLayer, Marker, Popup,GeoJSON } from "react-leaflet";
import "leaflet/dist/leaflet.css";

import L from "leaflet";
import location from './location.png'
import { useState ,useEffect} from "react";
import { indiaData } from "./india";
import './App.css'

const DefaultIcon = L.icon({
  iconUrl: location, 

  iconSize: [25, 25],
 
  
});

L.Marker.prototype.options.icon = DefaultIcon;

function WorldMap() {
   const getSize = () => {
    if (window.innerWidth < 480) return 4;
    if (window.innerWidth < 768) return 4;
    return 5;
  };

  const [size, setSize] = useState(getSize());

  useEffect(() => {
    const handleResize = () => setSize(getSize());
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);
 
console.log(indiaData)
 const places = [
    {
        "name": "Kakrapar Atomic Power Station",
        "year_established": 1993,
        "state": "Gujarat",
        "operator": "NPCIL",
        "capacity_MW": 440,
        "location": {"lat": 21.2397, "lon": 73.3519},
        "description": "Kakrapar Atomic Power Station (KAPS) is located near the city of Vyara in Gujarat, on the banks of the Tapti River. Commissioned in 1993, it plays a vital role in India's nuclear power generation and consists of pressurized heavy water reactors (PHWRs). Operated by NPCIL, KAPS has been significant for regional electricity supply and is also recognized for its safety upgrades over the years."
    },
    {
        "name": "Madras Atomic Power Station (Kalpakkam)",
        "year_established": 1984,
        "state": "Tamil Nadu",
        "operator": "NPCIL",
        "capacity_MW": 440,
        "location": {"lat": 12.5521, "lon": 80.1745},
        "description": "The Madras Atomic Power Station (MAPS), situated at Kalpakkam in Tamil Nadu, began operations in 1984 and is among the earliest nuclear power plants in southern India. It houses two PHWR units and is closely integrated with India's nuclear research and reprocessing facilities. Besides power generation, Kalpakkam is a hub for nuclear training and advanced reactor projects."
    },
    {
        "name": "Narora Atomic Power Station",
        "year_established": 1991,
        "state": "Uttar Pradesh",
        "operator": "NPCIL",
        "capacity_MW": 440,
        "location": {"lat": 28.1552, "lon": 78.4106},
        "description": "Narora Atomic Power Station (NAPS) is located on the banks of the Ganga River in Uttar Pradesh. Commissioned in 1991, NAPS operates PHWR units and supplies electricity to northern Indian states. The plant has contributed significantly to India's grid stability and is known for its strict adherence to nuclear safety protocols."
    },
    {
        "name": "Kaiga Nuclear Power Plant",
        "year_established": 2000,
        "state": "Karnataka",
        "operator": "NPCIL",
        "capacity_MW": 880,
        "location": {"lat": 14.8650, "lon": 74.4375},
        "description": "Kaiga Nuclear Power Plant, located in the Western Ghats of Karnataka, commenced operations in 2000. Surrounded by dense forests, the facility uses PHWR technology and is known for achieving record-breaking continuous reactor operation. It plays a major role in meeting Karnataka's electricity demand."
    },
    {
        "name": "Rajasthan Atomic Power Station",
        "year_established": 1973,
        "state": "Rajasthan",
        "operator": "NPCIL",
        "capacity_MW": 1180,
        "location": {"lat": 24.8796, "lon": 75.6022},
        "description": "Rajasthan Atomic Power Station (RAPS), located at Rawatbhata near Kota, is one of India's oldest nuclear power plants. Starting with Canadian collaboration in the 1970s, RAPS has expanded to multiple PHWR units and remains one of the largest nuclear facilities in the country. It is vital for the energy needs of northwestern India."
    },
    {
        "name": "Tarapur Atomic Power Station",
        "year_established": 1969,
        "state": "Maharashtra",
        "operator": "NPCIL",
        "capacity_MW": 1400,
        "location": {"lat": 19.8651, "lon": 72.6559},
        "description": "Tarapur Atomic Power Station (TAPS), located in Maharashtra, is India's first commercial nuclear power plant, commissioned in 1969. Initially built with U.S. cooperation, TAPS now operates both Boiling Water Reactors (BWRs) and PHWRs. It has been central to India's nuclear history and continues to supply a large portion of Maharashtra's electricity."
    },
    {
        "name": "Kudankulam Nuclear Power Plant",
        "year_established": 2013,
        "state": "Tamil Nadu",
        "operator": "NPCIL",
        "capacity_MW": 2000,
        "location": {"lat": 8.1690, "lon": 77.7110},
        "description": "Kudankulam Nuclear Power Plant (KKNPP), located in the Tirunelveli district of Tamil Nadu, is the largest nuclear power station in India. Built with Russian collaboration, it employs VVER (Pressurized Water Reactor) technology. Since commissioning in 2013, KKNPP has been a major contributor to southern India's power supply."
    }
]

const indiaBounds = [
  [6.5546079, 69.1113787],  
  [35.6745457, 98.395563]   
];
  return (
    <div className="map-container">
    <MapContainer  center={[22.9734, 78.6569]} 
      zoom={size}
     style={{height:'100vh'}}
    
      maxBounds={indiaBounds} 
      maxBoundsViscosity={1.0} >
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
       <GeoJSON data={indiaData} />
      {places.map((place, index) => (
        <Marker key={index} position={[place.location.lat, place.location.lon]}>
          <Popup className="con" >
            <strong  className="dis" style={{color:'red', }}>{place.name}</strong><br />
          <span className="dis">{place.description}</span>  
          </Popup>
        </Marker>
      ))}
   </MapContainer>
   </div>
  );
}

export default WorldMap;
