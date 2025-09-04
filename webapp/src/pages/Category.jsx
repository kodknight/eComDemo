import React from 'react'
import Nav from '../containers/Nav'
import CategorizedProducts from '../containers/CategorizedProducts'
import { useParams } from 'react-router-dom'

function Category() {
  const {name:category}=useParams()
  return (
    <>
      <Nav />
      <CategorizedProducts category={category}  isStretched={true}/>
    </>
  )
}

export default Category