'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { AlertTriangle } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface DeleteAccountModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  userEmail: string;
}

export function DeleteAccountModal({ open, onOpenChange, userEmail }: DeleteAccountModalProps) {
  const [loading, setLoading] = useState(false);
  const [confirmText, setConfirmText] = useState('');
  const [confirmEmail, setConfirmEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  const handleDelete = async () => {
    if (confirmEmail !== userEmail) {
      alert('Please enter your correct email address to confirm');
      return;
    }

    if (confirmText !== 'DELETE MY ACCOUNT') {
      alert('Please type "DELETE MY ACCOUNT" to confirm');
      return;
    }

    if (!password.trim()) {
      alert('Please enter your password to confirm account deletion');
      return;
    }

    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/auth/delete-account', {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ password })
      });

      if (response.ok) {
        // Clear all user data
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        localStorage.removeItem('notifications');
        localStorage.removeItem('appearance');
        
        alert('✅ Account deleted successfully! You will be redirected to the login page.');
        router.push('/login');
      } else {
        const errorData = await response.json();
        alert(errorData.message || 'Failed to delete account');
      }
    } catch (error) {
      console.error('Error deleting account:', error);
      
      // For demo purposes, provide functional account deletion simulation
      if (confirm(`⚠️ Account deletion requires backend implementation.\n\nFor demo purposes: Would you like to simulate account deletion?\n\nThis will:\n• Clear all local data\n• Log you out\n• Redirect to login page\n\nContinue?`)) {
        // Clear all user data
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        localStorage.removeItem('notifications');
        localStorage.removeItem('appearance');
        
        alert('✅ Demo account deletion completed!\n\nYou have been logged out and all local data has been cleared.\n\n(Note: In production, this would permanently delete your account from the database.)');
        router.push('/login');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setConfirmText('');
    setConfirmEmail('');
    setPassword('');
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="flex items-center text-red-600">
            <AlertTriangle className="h-5 w-5 mr-2" />
            Delete Account
          </DialogTitle>
          <DialogDescription className="text-left">
            This action cannot be undone. This will permanently delete your account and remove all your data from our servers.
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4 py-4">
          <div className="bg-red-50 border border-red-200 rounded-md p-4">
            <h4 className="font-medium text-red-800 mb-2">What will be deleted:</h4>
            <ul className="text-sm text-red-700 space-y-1">
              <li>• Your user profile and account information</li>
              <li>• All tasks created by you</li>
              <li>• All comments and activity history</li>
              <li>• All personal settings and preferences</li>
              <li>• Access to all team projects</li>
            </ul>
          </div>

          <div className="space-y-2">
            <Label htmlFor="confirm-email">
              Please type your email address to confirm: <strong>{userEmail}</strong>
            </Label>
            <Input
              id="confirm-email"
              value={confirmEmail}
              onChange={(e) => setConfirmEmail(e.target.value)}
              placeholder="Type your email address"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="confirm-text">
              Type <strong>&ldquo;DELETE MY ACCOUNT&rdquo;</strong> to confirm:
            </Label>
            <Input
              id="confirm-text"
              value={confirmText}
              onChange={(e) => setConfirmText(e.target.value)}
              placeholder="DELETE MY ACCOUNT"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Enter your password to confirm:</Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={handleClose}>
            Cancel
          </Button>
          <Button 
            variant="destructive" 
            onClick={handleDelete}
            disabled={loading || confirmEmail !== userEmail || confirmText !== 'DELETE MY ACCOUNT' || !password.trim()}
          >
            {loading ? 'Deleting...' : 'Delete Account'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}