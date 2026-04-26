import { Link } from 'react-router-dom'
import close from '../../assets/icons/close.png'
import AbstractBanner from '../../assets/icons/BannerAbstract.png'

import { BANNER_DATA } from "../../core/Constants"
import "./Banner.css"
import { useState } from 'react'


const Banner = () => {
  const [isExist, setIsExist] = useState(true)
  return (
    <div className={`banner ${isExist ? "" : "notExist"}`}

      style={{
        backgroundImage: `url(${AbstractBanner})`,
        backgroundPosition: `center`,
        backgroundRepeat: `no-repeat`
      }}>
      <div className='space'></div>
      <div className="content">
        <h3 className='label'>{BANNER_DATA.label}</h3>
        <Link to={BANNER_DATA.path}>{BANNER_DATA.link}</Link>

      </div>
      <button className='close' onClick={() => setIsExist(false)}>
        <img src={close} alt="" />
      </button>
    </div>
  )
}

export default Banner



/*

background: 

*/
