import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import Icon from '@/components/ui/AppIcon';

interface NutritionalData {
  date: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
}

interface MacroDistribution {
  name: string;
  value: number;
  color: string;
}

const NutritionalDashboard = () => {
  const weeklyData: NutritionalData[] = [
    { date: 'Mon', calories: 1850, protein: 85, carbs: 220, fat: 65, fiber: 28 },
    { date: 'Tue', calories: 1920, protein: 92, carbs: 235, fat: 68, fiber: 32 },
    { date: 'Wed', calories: 1780, protein: 78, carbs: 210, fat: 62, fiber: 25 },
    { date: 'Thu', calories: 1950, protein: 95, carbs: 245, fat: 70, fiber: 35 },
    { date: 'Fri', calories: 1820, protein: 82, carbs: 225, fat: 64, fiber: 30 },
    { date: 'Sat', calories: 2100, protein: 105, carbs: 260, fat: 75, fiber: 38 },
    { date: 'Sun', calories: 1980, protein: 88, carbs: 240, fat: 72, fiber: 33 }
  ];

  const macroDistribution: MacroDistribution[] = [
    { name: 'Carbs', value: 45, color: '#D97706' },
    { name: 'Protein', value: 25, color: '#059669' },
    { name: 'Fat', value: 30, color: '#DC2626' }
  ];

  const dailyGoals = {
    calories: 2000,
    protein: 100,
    carbs: 250,
    fat: 70,
    fiber: 35
  };

  const todayIntake = weeklyData[6]; // Sunday's data as today

  const calculateProgress = (current: number, goal: number) => {
    return Math.min((current / goal) * 100, 100);
  };

  const nutritionalTips = [
    {
      icon: 'FireIcon',
      title: 'Calorie Balance',
      tip: 'You\'re 20 calories under your daily goal. Consider adding a healthy snack.',
      status: 'good'
    },
    {
      icon: 'BeakerIcon',
      title: 'Protein Intake',
      tip: 'Great protein intake! You\'re meeting your muscle-building goals.',
      status: 'excellent'
    },
    {
      icon: 'HeartIcon',
      title: 'Fiber Goal',
      tip: 'Add more vegetables or fruits to reach your fiber target.',
      status: 'needs-improvement'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-poppins font-bold text-foreground mb-2">
          Nutritional Dashboard
        </h2>
        <p className="text-muted-foreground">
          Track your daily nutrition and health goals
        </p>
      </div>

      {/* Daily Progress Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Calories', current: todayIntake.calories, goal: dailyGoals.calories, unit: 'kcal', color: 'bg-primary' },
          { label: 'Protein', current: todayIntake.protein, goal: dailyGoals.protein, unit: 'g', color: 'bg-accent' },
          { label: 'Carbs', current: todayIntake.carbs, goal: dailyGoals.carbs, unit: 'g', color: 'bg-secondary' },
          { label: 'Fat', current: todayIntake.fat, goal: dailyGoals.fat, unit: 'g', color: 'bg-error' }
        ].map((item, index) => {
          const progress = calculateProgress(item.current, item.goal);
          return (
            <div key={index} className="bg-card rounded-lg p-4 shadow-warm">
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-sm font-semibold text-foreground">{item.label}</h4>
                <span className="text-xs text-muted-foreground">{item.unit}</span>
              </div>
              <div className="mb-2">
                <span className="text-2xl font-bold text-foreground">{item.current}</span>
                <span className="text-sm text-muted-foreground">/{item.goal}</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div
                  className={`h-2 rounded-full transition-all duration-300 ${item.color}`}
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                {progress.toFixed(0)}% of daily goal
              </p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Calorie Trend */}
        <div className="bg-card rounded-xl p-6 shadow-warm">
          <h3 className="text-lg font-poppins font-bold text-foreground mb-4">
            Weekly Calorie Trend
          </h3>
          <div className="h-64" aria-label="Weekly Calorie Intake Chart">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#FDE68A" />
                <XAxis dataKey="date" stroke="#6B7280" />
                <YAxis stroke="#6B7280" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#FFFFFF', 
                    border: '1px solid #FDE68A',
                    borderRadius: '8px'
                  }}
                />
                <Line 
                  type="monotone" 
                  dataKey="calories" 
                  stroke="#D97706" 
                  strokeWidth={3}
                  dot={{ fill: '#D97706', strokeWidth: 2, r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Macro Distribution */}
        <div className="bg-card rounded-xl p-6 shadow-warm">
          <h3 className="text-lg font-poppins font-bold text-foreground mb-4">
            Macro Distribution
          </h3>
          <div className="h-64" aria-label="Macronutrient Distribution Pie Chart">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={macroDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {macroDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  formatter={(value) => [`${value}%`, 'Percentage']}
                  contentStyle={{ 
                    backgroundColor: '#FFFFFF', 
                    border: '1px solid #FDE68A',
                    borderRadius: '8px'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center space-x-4 mt-4">
            {macroDistribution.map((item, index) => (
              <div key={index} className="flex items-center space-x-2">
                <div 
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-sm text-foreground">{item.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Weekly Nutrient Breakdown */}
      <div className="bg-card rounded-xl p-6 shadow-warm">
        <h3 className="text-lg font-poppins font-bold text-foreground mb-4">
          Weekly Nutrient Breakdown
        </h3>
        <div className="h-80" aria-label="Weekly Nutrient Breakdown Bar Chart">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#FDE68A" />
              <XAxis dataKey="date" stroke="#6B7280" />
              <YAxis stroke="#6B7280" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#FFFFFF', 
                  border: '1px solid #FDE68A',
                  borderRadius: '8px'
                }}
              />
              <Bar dataKey="protein" fill="#059669" name="Protein (g)" />
              <Bar dataKey="carbs" fill="#D97706" name="Carbs (g)" />
              <Bar dataKey="fat" fill="#DC2626" name="Fat (g)" />
              <Bar dataKey="fiber" fill="#7C3AED" name="Fiber (g)" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Nutritional Tips */}
      <div className="bg-card rounded-xl p-6 shadow-warm">
        <h3 className="text-lg font-poppins font-bold text-foreground mb-4">
          Personalized Nutrition Tips
        </h3>
        <div className="space-y-4">
          {nutritionalTips.map((tip, index) => (
            <div key={index} className="flex items-start space-x-4 p-4 bg-muted rounded-lg">
              <div className={`p-2 rounded-lg ${
                tip.status === 'excellent' ? 'bg-accent/20 text-accent' :
                tip.status === 'good'? 'bg-primary/20 text-primary' : 'bg-warning/20 text-warning'
              }`}>
                <Icon name={tip.icon as any} size={20} />
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-foreground mb-1">{tip.title}</h4>
                <p className="text-sm text-muted-foreground">{tip.tip}</p>
              </div>
              <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                tip.status === 'excellent' ? 'bg-accent text-white' :
                tip.status === 'good'? 'bg-primary text-white' : 'bg-warning text-white'
              }`}>
                {tip.status === 'excellent' ? 'Excellent' :
                 tip.status === 'good' ? 'Good' : 'Improve'}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NutritionalDashboard;