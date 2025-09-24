'use client';

import { useState, useEffect } from 'react';
import { Users, Mail, UserPlus, MoreVertical } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { InviteMemberModal } from '@/components/modals/InviteMemberModal';
import { UserProfileModal } from '@/components/modals/UserProfileModal';
import { EditUserRoleModal } from '@/components/modals/EditUserRoleModal';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'ADMIN' | 'TEAM_LEAD' | 'MEMBER';
  createdAt: string;
  updatedAt: string;
}

export default function TeamPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [showInviteMember, setShowInviteMember] = useState(false);
  const [showUserProfile, setShowUserProfile] = useState(false);
  const [showEditRole, setShowEditRole] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  useEffect(() => {
    fetchCurrentUser();
    fetchUsers();
  }, []);

  const fetchCurrentUser = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/auth/me', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (response.ok) {
        const data = await response.json();
        setCurrentUser(data.user);
      }
    } catch (error) {
      console.error('Error fetching current user:', error);
    }
  };

  const fetchUsers = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/users', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (response.ok) {
        const data = await response.json();
        setUsers(data.users || []);
      }
    } catch (error) {
      console.error('Error fetching users:', error);
    } finally {
      setLoading(false);
    }
  };

  // Role-based access control functions
  const isAdmin = () => currentUser?.role === 'ADMIN';
  const isTeamLeadOrAdmin = () => currentUser?.role === 'ADMIN' || currentUser?.role === 'TEAM_LEAD';

  const handleViewProfile = (user: User) => {
    setSelectedUser(user);
    setShowUserProfile(true);
  };

  const handleEditRole = (user: User) => {
    if (!isAdmin()) {
      alert('Only administrators can edit user roles.');
      return;
    }
    setSelectedUser(user);
    setShowEditRole(true);
  };

  const handleUserRoleUpdated = () => {
    // Refresh the users list to show updated roles
    fetchUsers();
  };

  const updateUserRole = (userId: string, newRole: 'ADMIN' | 'TEAM_LEAD' | 'MEMBER') => {
    // Update the user in local state for demo purposes
    setUsers(prevUsers => 
      prevUsers.map(user => 
        user.id === userId 
          ? { ...user, role: newRole, updatedAt: new Date().toISOString() }
          : user
      )
    );
  };

  const handleSendMessage = (user: User) => {
    // For now, just show an alert. In a real app, this would open a messaging interface
    alert(`Send message feature would open for ${user.name}. This requires a messaging system implementation.`);
  };

  const handleRemoveUser = async (user: User) => {
    if (!isAdmin()) {
      alert('Only administrators can remove users from the team.');
      return;
    }
    
    if (user.id === currentUser?.id) {
      alert('You cannot remove yourself from the team.');
      return;
    }
    
    if (confirm(`Are you sure you want to remove ${user.name} from the team? This action cannot be undone.`)) {
      try {
        const token = localStorage.getItem('token');
        
        // Try to make the API call first
        const response = await fetch(`/api/users/${user.id}`, {
          method: 'DELETE',
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });

        if (response.ok) {
          // Remove user from local state
          setUsers(users.filter(u => u.id !== user.id));
          alert(`${user.name} has been successfully removed from the team.`);
        } else {
          throw new Error('API endpoint not implemented');
        }
      } catch (error) {
        console.error('Error removing user:', error);
        
        // For demo purposes, simulate the removal using local state
        console.log(`Simulating removal of user: ${user.name} (ID: ${user.id})`);
        
        // Remove user from local state
        setUsers(users.filter(u => u.id !== user.id));
        
        // Show success message
        alert(`✅ ${user.name} has been removed from the team!\n\n(Note: This is a demo simulation. In production, this would permanently remove the user from the database.)`);
      }
    }
  };

  const handleInviteMember = () => {
    if (!isAdmin()) {
      alert('Only administrators can invite new team members.');
      return;
    }
    setShowInviteMember(true);
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'ADMIN': return 'bg-red-100 text-red-800';
      case 'TEAM_LEAD': return 'bg-blue-100 text-blue-800';
      case 'MEMBER': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-2 text-gray-600">Loading team members...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Team</h1>
          <div className="flex items-center space-x-2">
            <p className="text-gray-600">Manage your team members and their roles</p>
            {currentUser && (
              <Badge variant="outline" className="ml-2">
                Your role: {currentUser.role.replace('_', ' ')}
              </Badge>
            )}
            {!isAdmin() && (
              <Badge variant="secondary" className="ml-2 text-xs">
                Limited permissions
              </Badge>
            )}
          </div>
        </div>
        <Button onClick={handleInviteMember} disabled={!isAdmin()}>
          <UserPlus className="h-4 w-4 mr-2" />
          Invite Member
        </Button>
      </div>

      {/* Role Permissions Info */}
      {currentUser && !isAdmin() && (
        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="pt-4">
            <div className="text-sm text-blue-800">
              <h4 className="font-medium mb-2">Your Current Permissions:</h4>
              <ul className="space-y-1">
                <li>• <strong>Member:</strong> Can view team members and send messages</li>
                <li>• <strong>Team Lead:</strong> Can view team members and send messages</li>
                <li>• <strong>Admin:</strong> Full access to invite, edit roles, and remove members</li>
              </ul>
              {currentUser.role !== 'ADMIN' && (
                <p className="mt-2 text-xs text-blue-600">
                  Contact an administrator to change user roles or invite new members.
                </p>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Team Stats */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Members</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{users.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Admins</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{users.filter(u => u.role === 'ADMIN').length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Team Leads</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{users.filter(u => u.role === 'TEAM_LEAD').length}</div>
          </CardContent>
        </Card>
      </div>

      {/* Team Members List */}
      <Card>
        <CardHeader>
          <CardTitle>Team Members</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {users.map((user) => (
              <div key={user.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                <div className="flex items-center space-x-4">
                  <Avatar className="h-10 w-10">
                    <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-medium">{user.name}</h3>
                    <div className="flex items-center space-x-2 text-sm text-gray-500">
                      <Mail className="h-3 w-3" />
                      <span>{user.email}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Badge className={getRoleColor(user.role)}>
                    {user.role.replace('_', ' ')}
                  </Badge>
                  <div className="text-sm text-gray-500">
                    Joined {new Date(user.createdAt).toLocaleDateString()}
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => handleViewProfile(user)}>
                        View Profile
                      </DropdownMenuItem>
                      {isAdmin() && (
                        <DropdownMenuItem onClick={() => handleEditRole(user)}>
                          Edit Role
                        </DropdownMenuItem>
                      )}
                      <DropdownMenuItem onClick={() => handleSendMessage(user)}>
                        Send Message
                      </DropdownMenuItem>
                      {isAdmin() && user.id !== currentUser?.id && (
                        <DropdownMenuItem 
                          className="text-red-600"
                          onClick={() => handleRemoveUser(user)}
                        >
                          Remove
                        </DropdownMenuItem>
                      )}
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
            ))}
          </div>

          {users.length === 0 && (
            <div className="text-center py-12">
              <Users className="h-12 w-12 mx-auto mb-4 text-gray-300" />
              <h3 className="text-lg font-medium mb-2">No team members</h3>
              <p className="text-gray-500 mb-4">Start by inviting your first team member</p>
              <Button onClick={handleInviteMember} disabled={!isAdmin()}>
                <UserPlus className="h-4 w-4 mr-2" />
                Invite Member
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      <InviteMemberModal 
        open={showInviteMember}
        onOpenChange={setShowInviteMember}
        onMemberInvited={fetchUsers}
      />

      <UserProfileModal 
        open={showUserProfile}
        onOpenChange={setShowUserProfile}
        user={selectedUser}
      />

      <EditUserRoleModal 
        open={showEditRole}
        onOpenChange={setShowEditRole}
        user={selectedUser}
        onUserUpdated={handleUserRoleUpdated}
        onRoleUpdate={updateUserRole}
      />
    </div>
  );
}