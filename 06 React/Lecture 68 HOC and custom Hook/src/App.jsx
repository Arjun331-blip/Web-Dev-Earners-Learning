import React from 'react'
import Dashboard, { AuthDashboard } from './components/Dashboard'
import WithAuth from './utils/WithAuth'

function App() {
  return (
    <>
      {/* <Dashboard /> */}
      <AuthDashboard />
    </>
  )
}

export default App
