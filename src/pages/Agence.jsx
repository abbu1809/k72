import React from 'react'
import { useRef } from 'react'
import {useGSAP} from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'

const Agence = () => {

  gsap.registerPlugin(ScrollTrigger);

  const imageDivRef = useRef(null)
  const imageRef = useRef(null)

  const imageArray =[
    '../assests/Carl_480x640.jpg',
    '../assests/Olivier_480x640.jpg',
    '../assests/Lawrence_480x640.jpg',
    '../assests/HugoJoseph_480x640.jpg',
    '../assests/joel_480X640_3.jpg',
    '../assests/ChantalG_480x640.jpg',
    '../assests/MEGGIE_480X640_2.jpg',
    '../assests/SophieA_480x640.jpg',
    '../assests/Michele_480X640.jpg',
    '../assests/CAMILLE_480X640_2.jpg',
    '../assests/MEL_480X640.jpg',
  ]

   useGSAP(function(){
         gsap.to(imageDivRef.current,{
          scrollTrigger:{
            trigger:imageDivRef.current,
            start:"top 22.5%",
            end:"top -90%",
            scrub:true,
            pin:true,
            onUpdate:(elem)=>{
              let imageIndex;
              if (elem.progress<1) {
                 imageIndex =Math.floor(elem.progress*imageArray.length)
              }
              else{
                imageIndex=imageArray.length -1
              }
              imageRef.current.src=imageArray[imageIndex]
            }
          }
         })
   })
  
  return (
  <div>
      <div className='section1'>
      <div ref={imageDivRef} className=" absolute overflow-hidden h-[20vw] rounded-3xl w-[15vw]  top-42 left-[30vw]">
        <img ref={imageRef} src="../assests/Carl_480x640.jpg" alt="img" className='h-full w-full object-cover' />
      </div>
      <div className='relative font-[font2] ' >
    <div className=' mt-[55vh]' >
      <h1 className='text-[20vw] text-center uppercase leading-[18vw]'> Soixan7e
      <br/> 
      Douze </h1>
    </div>
    <div className='pl-[40%] mt-5'>
      <p className='text-4xl'>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Notre curiosité nourrit notre créativité. On reste humbles et on dit non aux gros egos, même le vôtre. Une marque est vivante. Elle a des valeurs, une personnalité, une histoire. Si on oublie ça, on peut faire de bons chiffres à court terme, mais on la tue à long terme. C’est pour ça qu’on s’engage à donner de la perspective, pour bâtir des marques influentes.</p>
    </div>
    </div>
    </div>
    <div className="section2 h-screen"></div>
  </div>
  )
}

export default Agence