'use client';

import React, { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

interface DietaryOption {
  id: string;
  name: string;
  description: string;
  icon: string;
}

interface FamilyMember {
  id: string;
  name: string;
  age: number;
  preferences: string[];
  allergies: string[];
  healthGoals: string[];
}

const DietaryPreferences = () => {
  const [selectedMember, setSelectedMember] = useState('self');
  const [familyMembers, setFamilyMembers] = useState<FamilyMember[]>([
    {
      id: 'self',
      name: 'Myself',
      age: 32,
      preferences: ['vegetarian', 'low-sodium'],
      allergies: ['nuts'],
      healthGoals: ['weight-loss', 'muscle-gain']
    },
    {
      id: 'spouse',
      name: 'Priya',
      age: 29,
      preferences: ['vegetarian', 'gluten-free'],
      allergies: [],
      healthGoals: ['heart-health']
    },
    {
      id: 'child1',
      name: 'Arjun',
      age: 8,
      preferences: ['vegetarian'],
      allergies: ['dairy'],
      healthGoals: ['growth', 'immunity']
    }
  ]);

  const dietaryOptions: DietaryOption[] = [
    {
      id: 'vegetarian',
      name: 'Vegetarian',
      description: 'No meat, poultry, or fish',
      icon: 'LeafIcon'
    },
    {
      id: 'vegan',
      name: 'Vegan',
      description: 'No animal products',
      icon: 'SparklesIcon'
    },
    {
      id: 'jain',
      name: 'Jain',
      description: 'No root vegetables',
      icon: 'HeartIcon'
    },
    {
      id: 'gluten-free',
      name: 'Gluten Free',
      description: 'No wheat, barley, or rye',
      icon: 'ShieldCheckIcon'
    },
    {
      id: 'low-sodium',
      name: 'Low Sodium',
      description: 'Reduced salt content',
      icon: 'BeakerIcon'
    },
    {
      id: 'diabetic',
      name: 'Diabetic Friendly',
      description: 'Low sugar and carbs',
      icon: 'ChartBarIcon'
    }
  ];

  const allergyOptions = [
    'Nuts', 'Dairy', 'Eggs', 'Soy', 'Shellfish', 'Fish', 'Sesame', 'Mustard'
  ];

  const healthGoalOptions = [
    'Weight Loss', 'Weight Gain', 'Muscle Gain', 'Heart Health', 
    'Diabetes Management', 'Immunity Boost', 'Growth (Kids)', 'Energy Boost'
  ];

  const togglePreference = (preferenceId: string) => {
    setFamilyMembers(prev => prev.map(member => {
      if (member.id === selectedMember) {
        const preferences = member.preferences.includes(preferenceId)
          ? member.preferences.filter(p => p !== preferenceId)
          : [...member.preferences, preferenceId];
        return { ...member, preferences };
      }
      return member;
    }));
  };

  const toggleAllergy = (allergy: string) => {
    setFamilyMembers(prev => prev.map(member => {
      if (member.id === selectedMember) {
        const allergies = member.allergies.includes(allergy.toLowerCase())
          ? member.allergies.filter(a => a !== allergy.toLowerCase())
          : [...member.allergies, allergy.toLowerCase()];
        return { ...member, allergies };
      }
      return member;
    }));
  };

  const toggleHealthGoal = (goal: string) => {
    setFamilyMembers(prev => prev.map(member => {
      if (member.id === selectedMember) {
        const goalId = goal.toLowerCase().replace(/\s+/g, '-').replace(/[()]/g, '');
        const healthGoals = member.healthGoals.includes(goalId)
          ? member.healthGoals.filter(g => g !== goalId)
          : [...member.healthGoals, goalId];
        return { ...member, healthGoals };
      }
      return member;
    }));
  };

  const currentMember = familyMembers.find(m => m.id === selectedMember)!;

  return (
    <div className="bg-card rounded-xl p-6 shadow-warm">
      <h3 className="text-xl font-poppins font-bold text-foreground mb-6">
        Dietary Preferences & Health Goals
      </h3>

      {/* Family Member Selector */}
      <div className="mb-6">
        <h4 className="text-sm font-semibold text-foreground mb-3">Select Family Member</h4>
        <div className="flex flex-wrap gap-2">
          {familyMembers.map(member => (
            <button
              key={member.id}
              onClick={() => setSelectedMember(member.id)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                selectedMember === member.id
                  ? 'bg-primary text-white shadow-warm'
                  : 'bg-muted text-foreground hover:bg-primary/10'
              }`}
            >
              {member.name} {member.age > 0 && `(${member.age})`}
            </button>
          ))}
        </div>
      </div>

      {/* Dietary Preferences */}
      <div className="mb-6">
        <h4 className="text-sm font-semibold text-foreground mb-3">Dietary Preferences</h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {dietaryOptions.map(option => (
            <div
              key={option.id}
              onClick={() => togglePreference(option.id)}
              className={`p-4 border rounded-lg cursor-pointer transition-all duration-200 ${
                currentMember.preferences.includes(option.id)
                  ? 'border-primary bg-primary/10' :'border-border hover:border-primary/50'
              }`}
            >
              <div className="flex items-center space-x-3">
                <Icon
                  name={option.icon as any}
                  size={20}
                  className={currentMember.preferences.includes(option.id) ? 'text-primary' : 'text-muted-foreground'}
                />
                <div>
                  <p className="font-medium text-foreground">{option.name}</p>
                  <p className="text-xs text-muted-foreground">{option.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Allergies */}
      <div className="mb-6">
        <h4 className="text-sm font-semibold text-foreground mb-3">Allergies & Restrictions</h4>
        <div className="flex flex-wrap gap-2">
          {allergyOptions.map(allergy => (
            <button
              key={allergy}
              onClick={() => toggleAllergy(allergy)}
              className={`px-3 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                currentMember.allergies.includes(allergy.toLowerCase())
                  ? 'bg-error text-white' :'bg-muted text-foreground hover:bg-error/10'
              }`}
            >
              {allergy}
            </button>
          ))}
        </div>
      </div>

      {/* Health Goals */}
      <div className="mb-6">
        <h4 className="text-sm font-semibold text-foreground mb-3">Health Goals</h4>
        <div className="flex flex-wrap gap-2">
          {healthGoalOptions.map(goal => {
            const goalId = goal.toLowerCase().replace(/\s+/g, '-').replace(/[()]/g, '');
            return (
              <button
                key={goal}
                onClick={() => toggleHealthGoal(goal)}
                className={`px-3 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  currentMember.healthGoals.includes(goalId)
                    ? 'bg-accent text-white' :'bg-muted text-foreground hover:bg-accent/10'
                }`}
              >
                {goal}
              </button>
            );
          })}
        </div>
      </div>

      {/* Summary */}
      <div className="bg-muted rounded-lg p-4">
        <h5 className="font-semibold text-foreground mb-2">
          Preferences Summary for {currentMember.name}
        </h5>
        <div className="space-y-2 text-sm">
          <div>
            <span className="font-medium text-foreground">Dietary: </span>
            <span className="text-muted-foreground">
              {currentMember.preferences.length > 0 
                ? currentMember.preferences.map(p => 
                    dietaryOptions.find(opt => opt.id === p)?.name
                  ).join(', ')
                : 'No specific preferences'
              }
            </span>
          </div>
          <div>
            <span className="font-medium text-foreground">Allergies: </span>
            <span className="text-muted-foreground">
              {currentMember.allergies.length > 0 
                ? currentMember.allergies.map(a => 
                    a.charAt(0).toUpperCase() + a.slice(1)
                  ).join(', ')
                : 'None'
              }
            </span>
          </div>
          <div>
            <span className="font-medium text-foreground">Goals: </span>
            <span className="text-muted-foreground">
              {currentMember.healthGoals.length > 0 
                ? currentMember.healthGoals.map(g => 
                    healthGoalOptions.find(opt => 
                      opt.toLowerCase().replace(/\s+/g, '-').replace(/[()]/g, '') === g
                    )
                  ).join(', ')
                : 'No specific goals'
              }
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DietaryPreferences;