"use client"

import React from 'react';
import { Edit2, Save, X } from 'lucide-react';

const ProfileHeader = ({ isEditing, setIsEditing, handleSave, handleCancel, loading }) => {
    return (
        <div className="bg-secondary/40 border-b border-border px-6 py-4">
            <div className="flex justify-between items-center gap-4">
                <h2 className="text-lg font-semibold text-card-foreground">Profile Information</h2>
                {!isEditing ? (
                    <button
                        onClick={() => setIsEditing(true)}
                        className="btn-primary flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200"
                    >
                        <Edit2 size={15} />
                        Edit Profile
                    </button>
                ) : (
                    <div className="flex gap-2">
                        <button
                            onClick={handleSave}
                            disabled={loading}
                            className="btn-primary flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium disabled:opacity-50 transition-all duration-200"
                        >
                            <Save size={15} />
                            {loading ? 'Saving...' : 'Save Changes'}
                        </button>
                        <button
                            onClick={handleCancel}
                            className="btn-secondary flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200"
                        >
                            <X size={15} />
                            Cancel
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProfileHeader;
