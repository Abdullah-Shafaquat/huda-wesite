import DoubleFlipText from "@/componets/animations/DoubleFlipText";
import StatsContainer from "./container";
import Herosection from "./herosection";
import OurClients from "./ourclients";
import UxAi from "./uxai";
import VideoSection from "./videosection";


function Homepage() {
    return ( 
        <div>
            <Herosection/>
            <VideoSection/>
            <StatsContainer/>
            <UxAi/>
            <OurClients/>
            
        </div>
     );
}

export default Homepage;