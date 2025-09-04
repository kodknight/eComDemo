import React from 'react'
import { UsersList } from '../containers/UsersList'
import Nav from "../containers/Nav"
import { TitledPane } from '../components/TitledPane'
export const AdminUsers = () => {
  return (<>
    <Nav />

    <TitledPane header={"Users"}>
      <UsersList />
    </TitledPane>
  </>
  )
}
