import React, { createContext, useContext, useState, useEffect } from 'react';

export type RiskLevel = 'Low' | 'Medium' | 'High';
export type InvestmentStyle = 'Short-term' | 'Long-term';
export type InvestmentGoal = 'Growth' | 'Safety';

interface UserProfile {
  riskLevel: RiskLevel;
  style: InvestmentStyle;
  goal: InvestmentGoal;
}

interface UserContextType {
  profile: UserProfile;
  updateProfile: (updates: Partial<UserProfile>) => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: React.ReactNode }) {
  const [profile, setProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('sentinel_user_profile');
    return saved ? JSON.parse(saved) : {
      riskLevel: 'Medium',
      style: 'Short-term',
      goal: 'Growth'
    };
  });

  useEffect(() => {
    localStorage.setItem('sentinel_user_profile', JSON.stringify(profile));
  }, [profile]);

  const updateProfile = (updates: Partial<UserProfile>) => {
    setProfile(prev => ({ ...prev, ...updates }));
  };

  return (
    <UserContext.Provider value={{ profile, updateProfile }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
}
