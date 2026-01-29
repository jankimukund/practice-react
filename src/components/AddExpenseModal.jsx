import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addExpense, updateExpense } from '../store/expenseSlice';
import { createGroup } from '../store/groupSlice';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Stack,
  InputAdornment,
  Typography,
  Box,
  Chip,
  IconButton
} from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import AddIcon from '@mui/icons-material/Add';
import dayjs from 'dayjs';

// We might not have uuid installed, lets use Date.now() + random
const generateId = () => Date.now().toString(36) + Math.random().toString(36).substr(2);

const dummyFriends = ['Rahul', 'Priya', 'Amit', 'Sneha', 'Vikram', 'Anjali', 'Rohan', 'Kavya'];

const AddExpenseModal = ({ open, onClose, editData = null }) => {
  const dispatch = useDispatch();
  
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState(dayjs());
  
  // Friend Selection State
  const [selectedFriends, setSelectedFriends] = useState([]);
  const [customFriendName, setCustomFriendName] = useState('');
  const [error, setError] = useState(false);

  // Initialize with editData if available
  React.useEffect(() => {
    if (editData) {
      setAmount(editData.amount.toString());
      setDescription(editData.description);
      setDate(dayjs(editData.date));
      // Extract friends from involvedMembers (excluding 'You')
      // Extract friends from involvedMembers (excluding 'You')
      // Handle both legacy (string) and new (object) formats
      let friends = [];
      if (editData.involvedMembers) {
         friends = editData.involvedMembers
           .map(m => (typeof m === 'string' ? m : m.name)) // Convert object to name if needed
           .filter(name => name !== 'You');
      }
      setSelectedFriends(friends);
    } else {
        // Reset if opening in add mode
        setAmount('');
        setDescription('');
        setDate(dayjs());
        setSelectedFriends([]);
        setCustomFriendName('');
        setError(false);
    }
  }, [editData, open]);

  // Total people = You + Selected Friends
  const effectiveCount = selectedFriends.length + 1;

  const handleAddCustomFriend = () => {
    if (customFriendName.trim()) {
      if (!selectedFriends.includes(customFriendName.trim())) {
        setSelectedFriends([...selectedFriends, customFriendName.trim()]);
      }
      setCustomFriendName('');
    }
  };

  const toggleFriend = (name) => {
    if (selectedFriends.includes(name)) {
      setSelectedFriends(selectedFriends.filter(f => f !== name));
    } else {
      setSelectedFriends([...selectedFriends, name]);
    }
  };

  const handleSave = () => {
    // Basic validation
    if (!amount || !description) {
      setError(true);
      return;
    }

    const totalAmount = parseFloat(amount);
    const splitAmount = effectiveCount > 0 ? (totalAmount / effectiveCount).toFixed(2) : totalAmount;

    let groupName = 'Personal';
    if (selectedFriends.length > 0) {
       groupName = selectedFriends.length === 1 ? `Split with ${selectedFriends[0]}` : 'Group Split';
       
       if (!editData) {
           // Only create new group on Add, not Edit (simplification)
           const newGroupId = generateId();
           const newGroupPayload = {
                 id: newGroupId,
                 name: description || "Expense Group",
                 members: selectedFriends
           };
           dispatch(createGroup(newGroupPayload));
       }
    }

    const expensePayload = {
      id: editData ? editData.id : generateId(),
      amount: totalAmount,
      description,
      category: 'General',
      date: date.toISOString(),
      friendsCount: effectiveCount,
      splitAmount: parseFloat(splitAmount),
      groupName: groupName,
      involvedMembers: [
          { name: 'You', status: 'Paid' }, // Assumes You paid the full amount
          ...selectedFriends.map(friend => ({ name: friend, status: 'Unpaid' }))
      ],
    };

    if (editData) {
        dispatch(updateExpense(expensePayload));
    } else {
        dispatch(addExpense(expensePayload));
    }
    
    // Reset form
    setAmount('');
    setDescription('');
    setDate(dayjs());
    setSelectedFriends([]);
    setCustomFriendName('');
    setError(false);
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle sx={{ fontWeight: 'bold' }}>
          {editData ? 'Edit Expense' : 'Add New Expense'}
      </DialogTitle>
      <DialogContent dividers>
        <Stack spacing={3} sx={{ mt: 1 }}>
          <TextField
            label="Amount"
            type="number"
            fullWidth
            required
            InputProps={{
              startAdornment: <InputAdornment position="start">$</InputAdornment>,
            }}
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            error={error && !amount}
          />
          <TextField
            label="Description"
            fullWidth
            required
            placeholder="What is this for?"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            error={error && !description}
          />
          
          <DatePicker
            label="Date"
            value={date}
            onChange={(newValue) => setDate(newValue)}
            slotProps={{ textField: { fullWidth: true } }}
          />

          <Box>
            <Typography variant="subtitle2" gutterBottom color="text.secondary">
              Split with friends (Click to add):
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 2 }}>
              {dummyFriends.map((name) => (
                <Chip 
                  key={name} 
                  label={name} 
                  onClick={() => toggleFriend(name)}
                  color={selectedFriends.includes(name) ? "primary" : "default"}
                  variant={selectedFriends.includes(name) ? "filled" : "outlined"}
                  clickable
                />
              ))}
            </Box>

            <Stack direction="row" spacing={1}>
              <TextField
                label="Add Custom Name"
                size="small"
                fullWidth
                value={customFriendName}
                onChange={(e) => setCustomFriendName(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddCustomFriend();
                  }
                }}
              />
              <IconButton onClick={handleAddCustomFriend} color="primary" sx={{ border: '1px solid', borderRadius: 1 }}>
                <AddIcon />
              </IconButton>
            </Stack>

            <Box sx={{ mt: 2, p: 2, bgcolor: 'background.paper', borderRadius: 2 }}>
               <Typography variant="caption" color="text.secondary" display="block" gutterBottom>
                  Involved in this split:
               </Typography>
               <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                  <Chip label="You" color="secondary" size="small" />
                  {selectedFriends.map((friend, index) => (
                    <Chip 
                      key={index} 
                      label={friend} 
                      onDelete={() => toggleFriend(friend)}
                      color="primary" 
                      size="small"
                    />
                  ))}
               </Box>
            </Box>
          </Box>
          
          {amount && (
            <Typography variant="h6" color="primary" align="center" sx={{ mt: 2 }}>
              Per person share: ${ (parseFloat(amount) / effectiveCount).toFixed(2) }
            </Typography>
          )}

        </Stack>
      </DialogContent>
      <DialogActions sx={{ p: 2 }}>
        <Button onClick={onClose} color="inherit">Cancel</Button>
        <Button onClick={handleSave} variant="contained" color="primary" size="large">
          Save Expense
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default AddExpenseModal;
