import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material'
import React from 'react'

const View = () => {
  return (
    <div>
        <br /><br /><br /><br /><br />
        <TableContainer>
            <Table>
                <TableHead>
                    <TableRow>
                        <TableCell>NAME</TableCell>
                        <TableCell>AGE</TableCell>
                        <TableCell>DEPARTMENT</TableCell>
                        <TableCell>MARK</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                 <TableRow>
                        <TableCell></TableCell>
                        <TableCell></TableCell>
                        <TableCell></TableCell>
                        <TableCell></TableCell>
                    </TableRow>
                    </TableBody>
                    </Table>
                    </TableContainer>


    </div>
  )
}

export default View