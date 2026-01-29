import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { createGroup, deleteGroup, addMemberToGroup } from '../store/groupSlice';
import {
  Box,
  Button,
  TextField,
  Typography,
  Paper,
  Stack,
  IconButton,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Divider,
  Collapse,
  Chip
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import GroupAddIcon from '@mui/icons-material/GroupAdd';
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';
import GroupIcon from '@mui/icons-material/Group';

const GroupManager = () => {
  const dispatch = useDispatch();
  const groups = useSelector((state) => state.groups.groups);
  const [newGroupName, setNewGroupName] = useState('');
  const [newMemberName, setNewMemberName] = useState('');
  const [activeGroupId, setActiveGroupId] = useState(null);

  const handleCreateGroup = () => {
    if (!newGroupName.trim()) return;
    const newGroup = {
      id: Date.now().toString(), // simple ID
      name: newGroupName,
      members: [] 
    };
    dispatch(createGroup(newGroup));
    setNewGroupName('');
  };

  const handleAddMember = (groupId) => {
    if (!newMemberName.trim()) return;
    dispatch(addMemberToGroup({ groupId, memberName: newMemberName }));
    setNewMemberName('');
  };

  return (
    <Paper sx={{ p: 2, mb: 3 }}>
      <Typography variant="h6" gutterBottom color="primary">
        Manage Groups & Friends
      </Typography>
      
      {/* Create Group Section */}
      <Stack direction="row" spacing={2} sx={{ mb: 3 }}>
        <TextField 
          label="New Group Name" 
          variant="outlined" 
          size="small" 
          fullWidth
          value={newGroupName}
          onChange={(e) => setNewGroupName(e.target.value)}
          placeholder="e.g. Goa Trip, Office Lunch"
        />
        <Button 
          variant="contained" 
          startIcon={<GroupAddIcon />}
          onClick={handleCreateGroup}
          sx={{ whiteSpace: 'nowrap' }}
        >
          Create
        </Button>
      </Stack>

      <Divider sx={{ mb: 2 }} />

      {/* List Groups */}
      <List>
        {groups.map((group) => (
          <Box key={group.id} sx={{ mb: 1, border: '1px solid #333', borderRadius: 1 }}>
            <ListItem 
              secondaryAction={
                <IconButton edge="end" aria-label="delete" onClick={() => dispatch(deleteGroup(group.id))}>
                  <DeleteIcon color="error" />
                </IconButton>
              }
              disablePadding
              sx={{ p: 1 }}
            >
              <ListItemIcon onClick={() => setActiveGroupId(activeGroupId === group.id ? null : group.id)} sx={{ cursor: 'pointer' }}>
                 <GroupIcon color="secondary" />
              </ListItemIcon>
              <ListItemText 
                primary={group.name} 
                secondary={`${group.members.length} members`}
                onClick={() => setActiveGroupId(activeGroupId === group.id ? null : group.id)}
                sx={{ cursor: 'pointer' }}
              />
              {activeGroupId === group.id ? <ExpandLess /> : <ExpandMore />}
            </ListItem>
            
            <Collapse in={activeGroupId === group.id} timeout="auto" unmountOnExit>
              <Box sx={{ p: 2, bgcolor: 'background.paper' }}>
                <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
                  <TextField
                    label="Friend Name"
                    size="small"
                    fullWidth
                    value={newMemberName}
                    onChange={(e) => setNewMemberName(e.target.value)}
                  />
                  <Button 
                    variant="outlined" 
                    onClick={() => handleAddMember(group.id)}
                    startIcon={<PersonAddIcon />}
                  >
                    Add
                  </Button>
                </Stack>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                  {group.members.length === 0 ? (
                    <Typography variant="caption" color="text.secondary">No members yet. Add some friends!</Typography>
                  ) : (
                    group.members.map((member, index) => (
                      <Chip key={index} label={member} variant="outlined" />
                    ))
                  )}
                </Box>
              </Box>
            </Collapse>
          </Box>
        ))}
        {groups.length === 0 && (
          <Typography variant="body2" color="text.secondary" align="center">
            No groups created yet.
          </Typography>
        )}
      </List>
    </Paper>
  );
};

export default GroupManager;
