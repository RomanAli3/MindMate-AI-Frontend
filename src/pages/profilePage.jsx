import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserContext } from '../context/user.context.jsx';

const BASE_URL = 'http://localhost:3000/user';

function ProfilePage() {
  const { user, setUser } = useContext(UserContext);
  const navigate = useNavigate();

  // Page states
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState({ type: '', text: '' });

  // Change Password states
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [passLoading, setPassLoading] = useState(false);

  // 1. GET /profile - Fetch current user details
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await fetch(`${BASE_URL}/profile`, {
          method: 'GET',
          credentials: 'include',
        });
        const data = await res.json();

        if (res.ok) {
          setUser(data.data || data.user || data);
        } else {
          navigate('/login');
        }
      } catch (err) {
        setMessage({ type: 'error', text: 'Unable to connect to the server.' });
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [setUser, navigate]);

  // 2. PATCH /change-password - Update user password
  const handleChangePassword = async (e) => {
    e.preventDefault();
    setMessage({ type: '', text: '' });
    setPassLoading(true);

    try {
      const res = await fetch(`${BASE_URL}/change-password`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ oldPassword, newPassword }),
      });
      const data = await res.json();

      if (res.ok) {
        setMessage({ type: 'success', text: data.message || 'Password updated successfully!' });
        setOldPassword('');
        setNewPassword('');
      } else {
        setMessage({ type: 'error', text: data.message || 'Failed to update password.' });
      }
    } catch (err) {
      setMessage({ type: 'error', text: 'Network error. Please try again.' });
    } finally {
      setPassLoading(false);
    }
  };

  // 3. POST /logout - Logout user
  const handleLogout = async () => {
    const confirmLogout = window.confirm('Are you sure you want to log out?');
    if (!confirmLogout) return;
    try {
      const res = await fetch(`${BASE_URL}/logout`, {
        method: 'POST',
        credentials: 'include',
      });

      if (res.ok) {
        setUser(null);
        navigate('/login');
      } else {
        setMessage({ type: 'error', text: 'Failed to log out.' });
      }
    } catch (err) {
      setMessage({ type: 'error', text: 'Server error during logout.' });
    }
  };

  // 4. DELETE /delete-user - Permanently delete account
  const handleDeleteAccount = async () => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete your account? This action cannot be undone.'
    );
    if (!confirmDelete) return;

    try {
      const res = await fetch(`${BASE_URL}/delete-user`, {
        method: 'DELETE',
        credentials: 'include',
      });

      if (res.ok) {
        setUser(null);
        alert('Your account has been permanently deleted.');
        navigate('/login');
      } else {
        const data = await res.json();
        setMessage({ type: 'error', text: data.message || 'Failed to delete account.' });
      }
    } catch (err) {
      setMessage({ type: 'error', text: 'An error occurred while deleting your account.' });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <p className="text-base font-medium text-blue-600 animate-pulse">Loading profile...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4">
      <div className="max-w-2xl mx-auto space-y-6">
        
        {/* Top Navigation Bar */}
        <div className="flex items-center justify-between">
          <button
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-blue-600 transition cursor-pointer"
          >
            <span>&larr;</span> Back to MindMate AI
          </button>
          <span className="text-sm font-semibold text-blue-600">Account Settings</span>
        </div>

        {/* Status Alert Message */}
        {message.text && (
          <div
            className={`p-4 rounded-xl text-sm font-medium border ${
              message.type === 'success'
                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                : 'bg-rose-50 text-rose-700 border-rose-200'
            }`}
          >
            {message.text}
          </div>
        )}

        {/* Section 1: User Profile Details */}
        <div className="bg-white shadow-sm border border-slate-200 rounded-2xl p-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-5 mb-6">
            <div className="flex items-center space-x-4">
              <div className="w-14 h-14 rounded-full bg-linear-to-tr from-blue-500 to-blue-600 text-white flex items-center justify-center text-xl font-bold uppercase shadow-sm">
                {user?.name?.charAt(0) || user?.userName?.charAt(0) || 'U'}
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-800">{user?.name || 'User Name'}</h1>
                <p className="text-sm text-slate-500">@{user?.userName || 'username'}</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-medium rounded-xl transition cursor-pointer"
            >
              Log out
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/80">
              <p className="text-xs text-slate-400 uppercase font-semibold tracking-wider">Full Name</p>
              <p className="text-slate-800 font-medium mt-1">{user?.name || 'N/A'}</p>
            </div>

            <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/80">
              <p className="text-xs text-slate-400 uppercase font-semibold tracking-wider">Username</p>
              <p className="text-slate-800 font-medium mt-1">{user?.userName || 'N/A'}</p>
            </div>

            <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/80">
              <p className="text-xs text-slate-400 uppercase font-semibold tracking-wider">Email Address</p>
              <p className="text-slate-800 font-medium mt-1">{user?.email || 'N/A'}</p>
            </div>

            <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/80">
              <p className="text-xs text-slate-400 uppercase font-semibold tracking-wider">Password</p>
              <p className="text-slate-800 font-medium mt-1 tracking-widest">••••••••</p>
            </div>
          </div>
        </div>

        {/* Section 2: Change Password Form */}
        <div className="bg-white shadow-sm border border-slate-200 rounded-2xl p-6">
          <h2 className="text-lg font-bold text-slate-800 mb-1">Change Password</h2>
          <p className="text-sm text-slate-500 mb-5">Update your password to keep your account secure.</p>
          
          <form onSubmit={handleChangePassword} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Current Password</label>
              <input
                type="password"
                required
                value={oldPassword}
                onChange={(e) => setOldPassword(e.target.value)}
                placeholder="Enter your current password"
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none transition"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">New Password</label>
              <input
                type="password"
                required
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Enter a new password"
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none transition"
              />
            </div>

            <div className="pt-1">
              <button
                type="submit"
                disabled={passLoading}
                className="w-full sm:w-auto px-6 py-2.5 bg-blue-500 hover:bg-blue-600 text-white text-sm font-medium rounded-xl shadow-sm transition disabled:opacity-50 cursor-pointer"
              >
                {passLoading ? 'Updating...' : 'Update Password'}
              </button>
            </div>
          </form>
        </div>

        {/* Section 3: Danger Zone */}
        <div className="bg-white shadow-sm border border-rose-200 rounded-2xl p-6">
          <h2 className="text-lg font-bold text-rose-600 mb-1">Delete Account</h2>
          <p className="text-sm text-slate-500 mb-4">
            Once you delete your account, all of your chat history and personal data will be permanently removed.
          </p>
          <button
            onClick={handleDeleteAccount}
            className="px-5 py-2.5 bg-rose-50 hover:bg-rose-600 text-rose-600 hover:text-white border border-rose-200 hover:border-rose-600 text-sm font-medium rounded-xl transition cursor-pointer"
          >
            Delete Account
          </button>
        </div>

      </div>
    </div>
  );
}

export default ProfilePage;