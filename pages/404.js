import Lottie from "react-lottie"
import animationData from './lottie/Error.json'

export default function Custom404() {
    const defaultOptions = {
        loop: true,
        autoplay: true,
        animationData: animationData,
        clickToPause:false,
        rendererSettings: {
          preserveAspectRatio: "xMidYMid slice"
        }
      };
    return <>
    <div className="w-screen h-screen bg-black flex justify-center align-middle">

            <Lottie 
	    options={defaultOptions}
        height={800}
        width={800}
      />

    </div>
    
    
    </>
  }