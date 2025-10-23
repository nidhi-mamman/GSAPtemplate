import Video from "../components/home/Video"
import HomeHeroTopText from '../components/home/HomeHeroTopText'
import HomeHeroBottomText from '../components/home/HomeHeroBottomText'
const Home = () => {
   return (
      <div className="text-white">
         <div className="h-screen w-screen fixed">
            <Video />
         </div>
         <div className="h-screen w-screen relative">
            <HomeHeroTopText/>
            <HomeHeroBottomText/>
         </div>
      </div>
   )
}

export default Home