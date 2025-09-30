import React ,{useState} from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import Banner from '../components/Banner'
import Collections from '../components/Collections'
import { Gents,Ladies } from '../data'
import WomenCollections from '../components/WomenCollections'
const MainPage = () => {
  const [gentsFashion,setgentsFashion]=useState(Gents)
  const [LadiesFashion,setLadiesFashion]=useState(Ladies)
  return (
    <div>
      <Header/>
      <Banner/>
      <Collections gentsFashion={gentsFashion}/>
      <WomenCollections LadiesFashion={LadiesFashion}/>
      <Footer/>
    </div>
  )
}

export default MainPage
