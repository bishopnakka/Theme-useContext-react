import React, { useState,useEffect } from 'react'
import { asset } from '../AssetData'



const Product1 = () => {
  
  return (
    <div className='products'>
    {asset.map((item)=> <div>
            <h2>{item.name}</h2>
            <div> 
              <img src={item.img} alt={item.id} />
            </div>
           
          </div>)
         } 
    </div>
  )
}

export default Product1
