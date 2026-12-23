import React from 'react'
import { useState } from 'react';
import ControlComponent from './components/ControlComponent';
import UnControlComponent from './components/UnControlComponent';
import UnControlComponentUseRef from './components/UnControlComponentUseRef';

function App() {
  

  return (
    <>
    <ControlComponent />
    <UnControlComponent />
    <UnControlComponentUseRef />
    </>
  )
}

export default App
