
import Hero from "../../components/Hero"

import Featurecard from "./Featurecard.jsx"
import RecentCard from "./Recent.jsx"
import Award from "./Award.jsx"
import Location from "./Location.jsx"
import Team from "./Team.jsx"
import PriceCard from './price.jsx'



const Home = () => {
  return (
    <div>
     
      {/* <ImageSlider /> */}
      <Hero  />
      <Featurecard />
      <RecentCard />
      <Award />
      <Location />
      <Team />
      <PriceCard />






    </div>
  )
}

export default Home
