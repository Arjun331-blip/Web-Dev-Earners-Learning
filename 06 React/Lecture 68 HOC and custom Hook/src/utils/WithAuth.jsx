import React from 'react'

function WithAuth(Component) {
  return function (){
    let isLoggdIn = true;
    if(isLoggdIn){
        return <Component />
    }
    return (
        <p>Please Login</p>
    )
  }
}

export default WithAuth;
