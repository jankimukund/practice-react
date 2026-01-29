import React, { useState } from 'react';
import { DataGrid } from '@mui/x-data-grid';
import { IconButton, Paper, Typography, Box, Stack } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import { useDispatch, useSelector } from 'react-redux';
import { deleteExpense } from '../store/expenseSlice';
import AddExpenseModal from './AddExpenseModal';

const ExpenseList = () => {
  const dispatch = useDispatch();
  const expenses = useSelector((state) => state.expenses.expenses);
  const [editData, setEditData] = useState(null);
  const [openEdit, setOpenEdit] = useState(false);

  const handleEdit = (row) => {
    setEditData(row);
    setOpenEdit(true);
  };

  const handleClose = () => {
    setOpenEdit(false);
    setEditData(null);
  };

  const columns = [
    { field: 'date', headerName: 'Date', width: 120, 
      valueFormatter: (params) => new Date(params.value).toLocaleDateString() },
    { field: 'description', headerName: 'Description', flex: 1 },
    { field: 'GroupPerson', headerName: 'Involved', width: 250, valueGetter: (params) => {
        const members = params.row.involvedMembers;
        if (!members) return '-';
        return members.map(m => m.name || m).join(', ');
    } },
    {field:"TotalPerson",headerName:"Total Person",width:120,valueGetter:(params)=>{
      const members = params.row.involvedMembers;
      if (!members) return 0;
      return members.length;
    }},
    { field: 'amount', headerName: 'Amount ($)', width: 120, type: 'number' },
    { field: 'splitAmount', headerName: 'Per Person', width: 120, type: 'number' },
    {
      field: 'actions',
      headerName: 'Actions',
      width: 120,
      renderCell: (params) => (
        <Stack direction="row">
           <IconButton
             color="primary"
             onClick={() => handleEdit(params.row)}
             size="small"
           >
             <EditIcon />
           </IconButton>
           <IconButton
             color="error"
             onClick={() => dispatch(deleteExpense(params.row.id))}
             size="small"
           >
             <DeleteIcon />
           </IconButton>
        </Stack>
      ),
    },
  ];

  return (
    <>
      <Paper sx={{ width: '100%', overflow: 'hidden', mt: 3, p: 2 }}>
        <Typography variant="h6" gutterBottom component="div" sx={{ p: 1 }}>
          Recent Transactions
        </Typography>
        <Box sx={{ height: 400, width: '100%' }}>
          <DataGrid
            rows={expenses}
            columns={columns}
            initialState={{
              pagination: {
                paginationModel: { page: 0, pageSize: 5 },
              },
            }}
            pageSizeOptions={[5, 10]}
            disableRowSelectionOnClick
            sx={{ border: 'none' }}
          />
        </Box>
      </Paper>
      {/* Modal for Editing */}
      <AddExpenseModal open={openEdit} onClose={handleClose} editData={editData} />
    </>
  );
};

export default ExpenseList;
