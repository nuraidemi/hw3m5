import React from 'react'

export default function Data({item}) {

  return (
    <div>
        <h2>{item.name}</h2>
        <h3>{item.username}</h3>
        <b>{item.phone}</b>
    </div>
  )
}
