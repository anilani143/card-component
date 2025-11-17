import React, { useEffect, useState } from 'react'
import './Card.css'

const Card = () => {

  const [product,setproduct]=useState([])
  const [visiable,setvisiable]=useState(10)


   useEffect(()=>{
    async function Apidata()
   {
      let res =await fetch('https://fakestoreapi.com/products');

      let data= await res.json()

      setproduct( data)
  
   }
   Apidata()

   },[]);
   

   function showmore()
   {
     setvisiable((prev)=>prev+10)
   }


   const visiableproduct=product.slice(0,visiable)

  return (
    <>
    <div className='container'>
        <h2> Card Component</h2>
        <div className='cards'>

         {
            visiableproduct.map((product)=>(
                <div key={product.key} className='card'>
                    <img src={product.image} alt={product.title}/>
                    <h3>{product.title}</h3>
                    <p className='product'>{product.category}</p>
                    <p>{product.price}</p>
                </div>
            ))
 
         }

        </div>

         {visiable < product.length && (<button  className="btn" onClick={showmore}>Show more</button>)}
    </div>
    </>
  )
}

export default Card
