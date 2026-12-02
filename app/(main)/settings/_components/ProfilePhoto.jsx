"use client"

import React from 'react';
import { User, Camera } from 'lucide-react';
import Image from 'next/image';

const ProfilePhoto = ({ user, isEditing, editedProfile, handlePhotoUpload }) => {
    return (
        <div className="flex flex-col items-center mb-8">
            <div className="relative">
                <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-primary/40 shadow-lg">
                    {(isEditing ? editedProfile.photo : user?.picture) ? (
                        <Image
                            src={isEditing ? editedProfile.photo : user?.picture}
                            alt="Profile"
                            width={112}
                            height={112}
                            className="w-full h-full object-cover"
                        />
                    ) : (
                        <div className="w-full h-full bg-primary/15 flex items-center justify-center">
                            <User size={42} className="text-primary" />
                        </div>
                    )}
                </div>

                {/* Camera Icon for Photo Upload */}
                {isEditing && (
                    <label className="btn-primary absolute bottom-1 right-1 p-2 rounded-full cursor-pointer shadow-lg transition-all duration-200 hover:scale-110">
                        <Camera size={16} />
                        <input
                            type="file"
                            accept="image/*"
                            onChange={handlePhotoUpload}
                            className="hidden"
                        />
                    </label>
                )}
            </div>
            {isEditing && (
                <p className="text-sm text-muted-foreground mt-2">Click camera icon to upload photo</p>
            )}
        </div>
    );
};

export default ProfilePhoto;
