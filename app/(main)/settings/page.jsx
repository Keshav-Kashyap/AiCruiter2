"use client"

import React, { useEffect, useState } from 'react';
import { useUser } from '@/app/provider';
import { supabase } from '@/services/supaBaseClient';
import ProfileForm from './_components/ProfileForm';
import LogoutButton from './_components/LogoutButton';
import ProfileHeader from './_components/ProfileHeader';
import ProfilePhoto from './_components/ProfilePhoto';
import { toast } from 'sonner';

export default function UserSettings() {
    const [isEditing, setIsEditing] = useState(false);
    const [loading, setLoading] = useState(false);
    const [refreshTrigger, setRefreshTrigger] = useState(0);
    const [originalUserData, setOriginalUserData] = useState(null);
    const userObj = useUser();
    const user = userObj?.user;

    const [editedProfile, setEditedProfile] = useState({
        name: '',
        email: '',
        phone: '',
        photo: null,
        emailVerified: true,
        phoneVerified: true,
        loginMethod: 'email' // 'email' or 'phone'
    });

    // Determine login method and verification status
    const determineLoginMethod = (userData) => {
        if (userData?.email && !userData?.phone) {
            return { loginMethod: 'email', emailVerified: true, phoneVerified: false };
        } else if (userData?.phone && !userData?.email) {
            return { loginMethod: 'phone', emailVerified: false, phoneVerified: true };
        } else if (userData?.email && userData?.phone) {
            // Both exist - determine primary login method (can be enhanced based on your auth logic)
            return { loginMethod: 'email', emailVerified: true, phoneVerified: true };
        }
        return { loginMethod: 'email', emailVerified: false, phoneVerified: false };
    };

    // Update edited profile when user data changes
    useEffect(() => {
        if (user) {
            const verificationData = determineLoginMethod(user);
            const profileData = {
                name: user.name || '',
                email: user.email || '',
                phone: user.phone || '',
                photo: user.picture || null,
                ...verificationData
            };

            setEditedProfile(profileData);
            setOriginalUserData(profileData);
        }
    }, [user, refreshTrigger]);

    const handlePhotoUpload = (event) => {
        const file = event.target.files[0];
        if (file) {
            // File size check (max 5MB)
            if (file.size > 5 * 1024 * 1024) {
                toast.error('Image size should be less than 5MB');
                return;
            }

            const reader = new FileReader();
            reader.onload = (e) => {
                setEditedProfile({ ...editedProfile, photo: e.target.result });
            };
            reader.readAsDataURL(file);
        }
    };

    // Handle field changes and update verification status
    const handleFieldChange = (field, value) => {
        const updatedProfile = { ...editedProfile, [field]: value };

        // Update verification status based on changes
        if (field === 'email' && originalUserData) {
            updatedProfile.emailVerified = value === originalUserData.email;
        }
        if (field === 'phone' && originalUserData) {
            updatedProfile.phoneVerified = value === originalUserData.phone;
        }

        setEditedProfile(updatedProfile);
    };

    const updateProfile = async () => {
        // Validation based on login method
        if (!editedProfile.name.trim()) {
            toast.error('Name cannot be empty');
            return;
        }

        // If user logged in with email, email is required
        if (originalUserData?.loginMethod === 'email' && !editedProfile.email.trim()) {
            toast.error('Email is required for your account');
            return;
        }

        // If user logged in with phone, phone is required
        if (originalUserData?.loginMethod === 'phone' && !editedProfile.phone.trim()) {
            toast.error('Phone number is required for your account');
            return;
        }

        if (editedProfile.email && !editedProfile.email.includes('@')) {
            toast.error('Please enter a valid email');
            return;
        }

        let phone = editedProfile.phone || "";
        phone = phone.replace(/^(\+91|91)/, "");


        if (phone && !/^[6-9]\d{9}$/.test(phone)) {
            toast.error('Please enter a valid 10-digit phone number');
            return;
        }

        setLoading(true);
        try {
            // Determine which field to use for the where clause
            const whereClause = user?.email
                ? { email: user.email }
                : { phone: user.phone };

            const updateData = {
                name: editedProfile.name.trim(),
                picture: editedProfile.photo
            };

            // Only update email if it's provided and different
            if (editedProfile.email.trim()) {
                updateData.email = editedProfile.email.trim();
            }

            // Only update phone if it's provided and different
            if (editedProfile.phone.trim()) {
                updateData.phone = editedProfile.phone.trim();
            }

            const { data, error } = await supabase
                .from('Users')
                .update(updateData)
                .match(whereClause)
                .select();

            if (error) {
                console.error('Error updating profile:', error);
                toast.error('Failed to update profile: ' + error.message);
            } else {
                console.log('Profile updated successfully:', data);
                toast.success('Profile updated successfully!');

                // Update user context if available
                if (userObj?.setUser && data?.[0]) {
                    const updatedUser = {
                        ...user,
                        name: data[0].name,
                        email: data[0].email,
                        phone: data[0].phone,
                        picture: data[0].picture
                    };
                    userObj.setUser(updatedUser);
                }

                // Show verification warning if needed
                if (!editedProfile.emailVerified || !editedProfile.phoneVerified) {
                    toast.info('Please verify your updated contact information');
                }

                // Trigger re-render
                setRefreshTrigger(prev => prev + 1);
            }
        } catch (error) {
            console.error('Error:', error);
            toast.error('Failed to update profile');
        } finally {
            setLoading(false);
        }
    };

    const handleSave = async () => {
        await updateProfile();
        setIsEditing(false);
    };

    const handleCancel = () => {
        if (originalUserData) {
            setEditedProfile({ ...originalUserData });
        }
        setIsEditing(false);
    };

    if (!user) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[400px] space-y-4 bg-background">
                <div className="relative">
                    <div className="w-16 h-16 rounded-full border-4 border-primary border-t-transparent animate-spin"></div>
                    <div className="absolute top-0 left-0 w-16 h-16 rounded-full border-4 border-primary/30 opacity-30 animate-ping"></div>
                </div>
                <p className="text-sm text-muted-foreground animate-pulse">Loading user data...</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background py-6 px-2 sm:px-6 transition-all duration-300">
            <div className="max-w-3xl mx-auto space-y-6">
                {/* Header */}
                <div className="flex items-center justify-between p-6 bg-card rounded-2xl border border-border shadow-sm">
                    <div>
                        <h1 className="text-2xl font-bold text-card-foreground tracking-tight">
                            Settings
                        </h1>
                        <p className="text-sm text-muted-foreground mt-1">
                            Manage your profile and account settings
                        </p>
                    </div>
                </div>

                {/* Profile Card */}
                <div className="bg-card rounded-2xl shadow-lg border border-border overflow-hidden">
                    <ProfileHeader
                        isEditing={isEditing}
                        setIsEditing={setIsEditing}
                        handleSave={handleSave}
                        handleCancel={handleCancel}
                        loading={loading}
                    />

                    <div className="p-6 sm:p-8">
                        <ProfilePhoto
                            user={user}
                            isEditing={isEditing}
                            editedProfile={editedProfile}
                            handlePhotoUpload={handlePhotoUpload}
                        />

                        <ProfileForm
                            user={user}
                            isEditing={isEditing}
                            editedProfile={editedProfile}
                            setEditedProfile={setEditedProfile}
                            handleFieldChange={handleFieldChange}
                            originalUserData={originalUserData}
                        />
                    </div>
                </div>

                {/* Danger Zone */}
                <div className="bg-card rounded-2xl border border-destructive/30 p-6 shadow-lg">
                    <div className="flex items-center gap-4 mb-6">
                        <div className="w-10 h-10 bg-destructive/15 border border-destructive/30 rounded-xl flex items-center justify-center shrink-0">
                            <svg className="w-5 h-5 text-destructive" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                            </svg>
                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-card-foreground">Account Session</h3>
                            <p className="text-sm text-muted-foreground">Sign out of your account on this device</p>
                        </div>
                    </div>

                    <LogoutButton />
                </div>
            </div>
        </div>
    );
}