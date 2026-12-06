import React from 'react'

//props children version type disable check
const Button = ({children, version, type, isDisabled}) => {
  return (
    <button className={`btn btn-${version}`} type = {type} disabled={isDisabled}>
      {children}
    </button>
  )
}

export default Button
