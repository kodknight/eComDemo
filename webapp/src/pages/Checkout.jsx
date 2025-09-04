import React, { useEffect, useState } from 'react'
import CheckoutHandler from '../components/CheckoutHandler'
import { useSearchParams } from 'react-router-dom'


const Checkout = () => {


  let [searchParams] = useSearchParams();
  const [isPurchaseSucceed,setPurchaseSucceed]=useState(searchParams.get("purchase_succeed")==="true")

  return (
    <CheckoutHandler isSuccess={isPurchaseSucceed} orderNumber={"#4566"} estimatedDelivery={5}/>
  )
}

export default Checkout