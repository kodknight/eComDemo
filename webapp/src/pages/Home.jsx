import React from 'react'
import Nav from '../containers/Nav'
import Categories from '../containers/Categories'
import FeaturedProducts from '../containers/FeaturedProducts'
import { useTranslation } from 'react-i18next'

function Home() {
  const { t } = useTranslation();
  return (
    <>
      <Nav />
      <Categories />
      <FeaturedProducts title={t("common.featured")}/>
    </>
  )
}

export default Home