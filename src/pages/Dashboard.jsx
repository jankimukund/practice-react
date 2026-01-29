import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { Box, Container, Grid, Paper, Typography, Fab, useTheme, Card, CardContent, Dialog, DialogTitle, DialogContent, List, ListItem, Divider, Chip, IconButton } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import CloseIcon from '@mui/icons-material/Close';
import LogoutIcon from '@mui/icons-material/Logout';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import TrendingDownIcon from '@mui/icons-material/TrendingDown';
import { logout } from '../store/authSlice';
import ExpenseList from '../components/ExpenseList';
import AddExpenseModal from '../components/AddExpenseModal';
import { createTheme, ThemeProvider } from '@mui/material/styles';

const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#bb86fc', // Purple for GPay vibes?
    },
    secondary: {
      main: '#03dac6', // Teal
    },
    background: {
      default: '#121212',
      paper: '#1e1e1e'
    }
  },
  typography: {
    fontFamily: 'Roboto, sans-serif',
    h4: { fontWeight: 600 },
  }
});

const Dashboard = () => {
  const dispatch = useDispatch();
  const theme = useTheme();
  const navigate = useNavigate();
  const expenses = useSelector(state => state.expenses.expenses);
  const [openModal, setOpenModal] = useState(false);
  const [openTransactionsModal, setOpenTransactionsModal] = useState(false);

  const totalExpense = expenses.reduce((acc, curr) => acc + curr.amount, 0);

  const totalItems = expenses.length;

  const monthlyBudget = 5000;

  const totalLent = expenses.reduce((acc, curr) => {
    return acc + (curr.amount - (curr.splitAmount || 0));
  }, 0);



  return (
    <ThemeProvider theme={darkTheme}>
      <Box sx={{ flexGrow: 1, minHeight: '100vh', bgcolor: 'background.default', p: 3 }}>
        <Container maxWidth="lg">
          {/* Header */}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
            <Typography variant="h4" color="text.primary">
              <span style={{ color: '#4285F4' }}>G</span>
              <span style={{ color: '#EA4335' }}>P</span>
              <span style={{ color: '#FBBC05' }}>a</span>
              <span style={{ color: '#34A853' }}>y</span> Split
            </Typography>
            <Fab variant="extended" size="medium" color="error" onClick={() => dispatch(logout())}>
              <LogoutIcon sx={{ mr: 1 }} />
              Logout
            </Fab>
          </Box>

          {/* Stats Cards */}
          <Grid container spacing={3} sx={{ mb: 4 }}>
            <Grid item xs={12} md={4}>
              <Card sx={{ bgcolor: 'secondary.main', color: 'black' }}>
                <CardContent sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Box>
                    <Typography variant="overline" sx={{ fontWeight: 'bold' }}>Total Balance</Typography>
                    <Typography variant="h4">${monthlyBudget.toFixed(2)}</Typography>
                  </Box>
                  <AccountBalanceWalletIcon fontSize="large" sx={{ opacity: 0.7 }} />
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} md={4}>
              <Card sx={{ bgcolor: '#cf6679', color: 'black' }}> {/* Error colorish for expense */}
                <CardContent sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Box>
                    <Typography variant="overline" sx={{ fontWeight: 'bold' }}>Total Expenses</Typography>
                    <Typography variant="h4">${totalExpense.toFixed(2)}</Typography>
                  </Box>
                  <TrendingDownIcon fontSize="large" sx={{ opacity: 0.7 }} />
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} md={4}>
              <Card
                sx={{
                  bgcolor: '#1e1e1e',
                  cursor: 'pointer',
                  transition: 'transform 0.2s',
                  '&:hover': { transform: 'scale(1.02)' }
                }}
                onClick={() => setOpenTransactionsModal(true)}
              >
                <CardContent sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Box>
                    <Typography variant="overline" color="text.secondary">Transactions</Typography>

                    <Typography variant="h4" color="text.primary">{totalItems}</Typography>
                  </Box>
                  <TrendingUpIcon fontSize="large" color="primary" />
                </CardContent>
              </Card>
            </Grid>
          </Grid>

          {/* Main Content */}
          <ExpenseList />

          <Fab
            color="primary"
            aria-label="add"
            sx={{ position: 'fixed', bottom: 32, right: 32 }}
            onClick={() => setOpenModal(true)}
          >
            <AddIcon />
          </Fab>

          <AddExpenseModal open={openModal} onClose={() => setOpenModal(false)} />

          {/* Transactions Detail Dialog */}
          <Dialog
            open={openTransactionsModal}
            onClose={() => setOpenTransactionsModal(false)}
            maxWidth="sm"
            fullWidth
            PaperProps={{
              style: {
                backgroundColor: '#1e1e1e',
                color: 'white'
              }
            }}
          >
            <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              Transaction History
              <IconButton onClick={() => setOpenTransactionsModal(false)} sx={{ color: 'grey.500' }}>
                <CloseIcon />
              </IconButton>
            </DialogTitle>
            <DialogContent dividers sx={{ borderColor: 'rgba(255,255,255,0.1)' }}>
              {expenses.length === 0 ? (
                <Typography align="center" color="text.secondary" sx={{ py: 3 }}>
                  No transactions to show.
                </Typography>
              ) : (
                <List>
                  {expenses.map((expense) => (
                    <React.Fragment key={expense.id}>
                      <ListItem sx={{ flexDirection: 'column', alignItems: 'flex-start', py: 2 }}>
                        {/* Header: Description & Amount */}
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', width: '100%', mb: 1 }}>
                          <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
                            {expense.description}
                          </Typography>
                          <Typography variant="h6" color="error.main">
                            -${(expense.amount - expense.involvedMembers.reduce((acc, m) => (typeof m !== 'string' && m.status === 'Paid' ? acc + (expense.splitAmount || 0) : acc), 0)).toFixed(2)}
                          </Typography>
                        </Box>

                        {/* Sub-header: Date & By */}
                        <Typography variant="caption" color="text.secondary" sx={{ mb: 2, display: 'block' }}>
                          {new Date(expense.date).toLocaleDateString()} • Paid by You
                        </Typography>

                        <Typography variant="caption" color="text.secondary" sx={{ mb: 2, display: 'block' }}>
                          Members: {expense.involvedMembers ? expense.involvedMembers.map(m => m.name || m).join(', ') : ''}
                        </Typography>

                        {/* Split Status Chips */}
                        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                          {expense.involvedMembers && Array.isArray(expense.involvedMembers) ? (
                            expense.involvedMembers.map((member, idx) => {
                              const isString = typeof member === 'string';
                              const name = isString ? member : member.name;
                              const status = isString ? 'Unpaid' : member.status; // Default legacy to Unpaid
                              const isPaid = status === 'Paid';

                              return (
                                <Chip
                                  key={idx}
                                  label={`${name}: ${status}`}
                                  size="small"
                                  color={isPaid ? "success" : "error"}
                                  variant="outlined"
                                  sx={{
                                    color: isPaid ? '#4caf50' : '#f44336',
                                    borderColor: isPaid ? '#4caf50' : '#f44336'
                                  }}
                                />
                              );
                            })
                          ) : null}
                        </Box>
                      </ListItem>
                      <Divider sx={{ bgcolor: 'rgba(255,255,255,0.1)' }} />
                    </React.Fragment>
                  ))}
                </List>
              )}
            </DialogContent>
          </Dialog>

        </Container>
      </Box>
    </ThemeProvider>
  );
};

export default Dashboard;
