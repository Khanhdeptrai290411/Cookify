import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import AuthService from '../services/authService';
import './Profile.css';

const Profile = () => {
  const navigate = useNavigate();
  const { user, logout, isAuthenticated } = useAuth();
  const [profile, setProfile] = useState(null);
  const [formData, setFormData] = useState({
    bio: '',
    dietaryPreference: ''
  });
  const [avatar, setAvatar] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    const currentProfile = AuthService.getCurrentProfile();

    setProfile(currentProfile);

    if (currentProfile) {
      setFormData({
        bio: currentProfile.bio || '',
        dietaryPreference: currentProfile.dietaryPreference || ''
      });
      if (currentProfile.avatarUrl) {
        setAvatarPreview(`http://localhost:5000${currentProfile.avatarUrl}`);
      }
    }
  }, [isAuthenticated, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setAvatar(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatarPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const profileData = {
        ...formData,
        avatar: avatar
      };

      const response = await AuthService.updateProfile(profileData);
      
      if (response.success) {
        setMessage('Profile updated successfully!');
        setProfile(response.data);
        setIsEditing(false);
        setAvatar(null);
      } else {
        setMessage(response.message || 'Failed to update profile');
      }
    } catch (error) {
      setMessage(error.message || 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  if (!isAuthenticated || !user) {
    return <div>Loading...</div>;
  }

  return (
    <div className="profile-container">
      <div className="profile-card">
        <div className="profile-header">
          <h2>My Profile</h2>
          <p>Manage your account settings and preferences</p>
        </div>

        {message && (
          <div className={`message ${message.includes('successfully') ? 'success' : 'error'}`}>
            {message}
          </div>
        )}

        <div className="profile-content">
          <div className="profile-avatar-section">
            <div className="avatar-container">
              <img
                src={avatarPreview || '/default-avatar.png'}
                alt="Profile Avatar"
                className="profile-avatar"
              />
              {isEditing && (
                <div className="avatar-upload">
                  <label htmlFor="avatar-input" className="avatar-upload-btn">
                    Change Photo
                  </label>
                  <input
                    id="avatar-input"
                    type="file"
                    accept="image/*"
                    onChange={handleAvatarChange}
                    style={{ display: 'none' }}
                  />
                </div>
              )}
            </div>
          </div>

          <div className="profile-info">
            <div className="info-group">
              <label>Name</label>
              <p className="info-value">{user.name}</p>
            </div>

            <div className="info-group">
              <label>Email</label>
              <p className="info-value">{user.email}</p>
            </div>

            {!isEditing ? (
              <>
                <div className="info-group">
                  <label>Bio</label>
                  <p className="info-value">{profile?.bio || 'No bio added yet'}</p>
                </div>

                <div className="info-group">
                  <label>Dietary Preference</label>
                  <p className="info-value">{profile?.dietaryPreference || 'Not specified'}</p>
                </div>

                <div className="profile-actions">
                  <Link to="/update-account" className="update-account-btn">
                    Update Account
                  </Link>
                  <button 
                    className="edit-btn"
                    onClick={() => setIsEditing(true)}
                  >
                    Edit Profile
                  </button>
                  <button 
                    className="logout-btn"
                    onClick={handleLogout}
                  >
                    Logout
                  </button>
                </div>
              </>
            ) : (
              <form onSubmit={handleSubmit} className="profile-form">
                <div className="form-group">
                  <label htmlFor="bio">Bio</label>
                  <textarea
                    id="bio"
                    name="bio"
                    value={formData.bio}
                    onChange={handleChange}
                    placeholder="Tell us about yourself..."
                    rows="4"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="dietaryPreference">Dietary Preference</label>
                  <select
                    id="dietaryPreference"
                    name="dietaryPreference"
                    value={formData.dietaryPreference}
                    onChange={handleChange}
                  >
                    <option value="">Select preference</option>
                    <option value="vegetarian">Vegetarian</option>
                    <option value="vegan">Vegan</option>
                    <option value="pescatarian">Pescatarian</option>
                    <option value="gluten-free">Gluten-free</option>
                    <option value="dairy-free">Dairy-free</option>
                    <option value="none">No restrictions</option>
                  </select>
                </div>

                <div className="form-actions">
                  <button 
                    type="submit" 
                    className="save-btn"
                    disabled={loading}
                  >
                    {loading ? 'Saving...' : 'Save Changes'}
                  </button>
                  <button 
                    type="button" 
                    className="cancel-btn"
                    onClick={() => {
                      setIsEditing(false);
                      setAvatar(null);
                      setAvatarPreview(profile?.avatarUrl ? `http://localhost:5000${profile.avatarUrl}` : null);
                      setFormData({
                        bio: profile?.bio || '',
                        dietaryPreference: profile?.dietaryPreference || ''
                      });
                    }}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile; 