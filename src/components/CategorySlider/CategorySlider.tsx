import GetAllCategoies from '@/api/AllCategory'
import React from 'react'
import CategorySwiper from '../CategorySwiper/CategorySwiper';


export default async function CategorySlider() {

    const {data} = await GetAllCategoies();
    

  return <>
  
    <CategorySwiper data={data}/>
  </>

}
