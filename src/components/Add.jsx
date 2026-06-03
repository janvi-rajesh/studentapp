import React from 'react'
import {Button, TextField, } from '@mui/material'

const Add = () => {
  return (
    <div>
         <br /><br /><br /><br /><br /><br /><br />
        <h1>Add Details</h1>
      <TextField label="Name" variant="outlined" color="secondary" focused/> <br /><br />
      <TextField label="Age" variant="outlined" color="secondary" focused/> <br /><br />
      <TextField label="Department" variant="outlined" color="secondary" focused/> <br /><br />
      <TextField label="Mark" variant="outlined" color="secondary" focused/> <br /><br />
      <Button variant="contained" color="secondary">Enter</Button>
    </div>
  )
}

export default Add