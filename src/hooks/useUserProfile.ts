import { useCallback, useState } from 'react';
import { loadUserProfile, saveUserProfile } from '../services/storage';
import { UserProfile } from '../types/request';

const EMPTY_PROFILE: UserProfile = {
  name: '',
  department: '',
  whatsAppNumber: '',
};

function isProfileComplete(profile: UserProfile): boolean {
  return (
    profile.name.trim().length > 0 &&
    profile.department.trim().length > 0 &&
    profile.whatsAppNumber.trim().length >= 8
  );
}

export function useUserProfile() {
  const [profile, setProfile] = useState<UserProfile>(() => loadUserProfile() ?? EMPTY_PROFILE);
  const [isEditing, setIsEditing] = useState<boolean>(() => {
    const saved = loadUserProfile();
    return !saved || !isProfileComplete(saved);
  });

  const updateProfile = useCallback((next: UserProfile) => {
    setProfile(next);
    saveUserProfile(next);
  }, []);

  const collapseIfComplete = useCallback((candidate: UserProfile) => {
    if (isProfileComplete(candidate)) {
      setIsEditing(false);
    }
  }, []);

  return {
    profile,
    isComplete: isProfileComplete(profile),
    isEditing,
    setIsEditing,
    updateProfile,
    collapseIfComplete,
  };
}
