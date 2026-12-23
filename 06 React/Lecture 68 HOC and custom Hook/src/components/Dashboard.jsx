import React from 'react'
import WithAuth from '../utils/WithAuth'

export default function Dashboard() {
  return (
    <div>
      <h1>Dashboard</h1>
    </div>
  )
}

export const AuthDashboard = WithAuth(Dashboard);
