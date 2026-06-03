import {  AppBar, Button, Toolbar } from '@mui/material'
import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div>
      <AppBar>
        <Toolbar>
          <h2>Student</h2> 
              <Link to="/add">
                <Button variant="contained" color="secondary">Add</Button>
                </Link> &nbsp;&nbsp;
                <Link to="/view">
                <Button variant="contained" color="secondary">View</Button>
                </Link> &nbsp;&nbsp;
         </Toolbar>
       </AppBar>
    </div>
  )
}

export default Navbar