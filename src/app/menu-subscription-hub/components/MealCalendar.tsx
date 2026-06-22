'use client';

import React, { useState } from 'react';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

interface MealItem {
  id: string;
  name: string;
  image: string;
  alt: string;
  provider: string;
  cuisine: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

interface CalendarDay {
  date: Date;
  meal?: MealItem;
  isToday: boolean;
  isPast: boolean;
}

const MealCalendar = () => {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  const mockMeals: MealItem[] = [
  {
    id: '1',
    name: 'Rajma Chawal with Pickle',
    image: "https://images.unsplash.com/photo-1730928650319-6ee3592661a4",
    alt: 'Traditional Indian rajma chawal served in white bowl with pickle and papad on wooden table',
    provider: 'Sharma Kitchen',
    cuisine: 'North Indian',
    calories: 450,
    protein: 18,
    carbs: 65,
    fat: 12
  },
  {
    id: '2',
    name: 'South Indian Sambar Rice',
    image: "https://images.unsplash.com/photo-1692616726788-08f0359d9c27",
    alt: 'South Indian sambar rice with vegetables served in banana leaf with coconut chutney',
    provider: 'Chennai Tiffins',
    cuisine: 'South Indian',
    calories: 380,
    protein: 12,
    carbs: 58,
    fat: 8
  },
  {
    id: '3',
    name: 'Gujarati Thali Special',
    image: "https://images.unsplash.com/photo-1585468527567-6a6caa16a599",
    alt: 'Complete Gujarati thali with dal, sabzi, roti, rice and sweets arranged on steel plate',
    provider: 'Gujarat Kitchen',
    cuisine: 'Gujarati',
    calories: 520,
    protein: 20,
    carbs: 72,
    fat: 15
  }];


  const generateCalendarDays = (): CalendarDay[] => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const today = new Date();

    const days: CalendarDay[] = [];

    // Add empty cells for days before the first day of the month
    for (let i = 0; i < firstDay.getDay(); i++) {
      days.push({
        date: new Date(year, month, -i),
        isToday: false,
        isPast: true
      });
    }

    // Add all days of the month
    for (let day = 1; day <= lastDay.getDate(); day++) {
      const date = new Date(year, month, day);
      const isToday = date.toDateString() === today.toDateString();
      const isPast = date < today && !isToday;

      // Assign mock meals to some days
      let meal: MealItem | undefined;
      if (day % 3 === 1) meal = mockMeals[0];else
      if (day % 3 === 2) meal = mockMeals[1];else
      if (day % 3 === 0) meal = mockMeals[2];

      days.push({
        date,
        meal,
        isToday,
        isPast
      });
    }

    return days;
  };

  const navigateMonth = (direction: 'prev' | 'next') => {
    setCurrentMonth((prev) => {
      const newMonth = new Date(prev);
      if (direction === 'prev') {
        newMonth.setMonth(prev.getMonth() - 1);
      } else {
        newMonth.setMonth(prev.getMonth() + 1);
      }
      return newMonth;
    });
  };

  const calendarDays = generateCalendarDays();
  const monthNames = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'];

  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <div className="bg-card rounded-xl p-6 shadow-warm">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-poppins font-bold text-foreground">
          Meal Calendar
        </h3>
        <div className="flex items-center space-x-4">
          <button
            onClick={() => navigateMonth('prev')}
            className="p-2 rounded-lg hover:bg-muted transition-warm">

            <Icon name="ChevronLeftIcon" size={20} />
          </button>
          <span className="text-lg font-semibold text-foreground min-w-[140px] text-center">
            {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
          </span>
          <button
            onClick={() => navigateMonth('next')}
            className="p-2 rounded-lg hover:bg-muted transition-warm">

            <Icon name="ChevronRightIcon" size={20} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-2 mb-4">
        {dayNames.map((day) =>
        <div key={day} className="text-center text-sm font-semibold text-muted-foreground py-2">
            {day}
          </div>
        )}
      </div>

      <div className="grid grid-cols-7 gap-2">
        {calendarDays.map((day, index) =>
        <div
          key={index}
          className={`aspect-square border rounded-lg p-1 cursor-pointer transition-all duration-200 ${
          day.isToday ?
          'border-primary bg-primary/10' :
          day.isPast ?
          'border-border bg-muted/50 opacity-60' : 'border-border hover:border-primary/50 hover:bg-muted/30'}`
          }
          onClick={() => setSelectedDate(day.date)}>

            <div className="h-full flex flex-col">
              <span className={`text-xs font-medium ${
            day.isToday ? 'text-primary' : 'text-foreground'}`
            }>
                {day.date.getDate()}
              </span>
              {day.meal &&
            <div className="flex-1 mt-1">
                  <div className="w-full h-8 rounded overflow-hidden">
                    <AppImage
                  src={day.meal.image}
                  alt={day.meal.alt}
                  className="w-full h-full object-cover" />

                  </div>
                  <p className="text-xs text-foreground mt-1 truncate">
                    {day.meal.name}
                  </p>
                </div>
            }
            </div>
          </div>
        )}
      </div>

      {selectedDate &&
      <div className="mt-6 p-4 bg-muted rounded-lg">
          <h4 className="font-semibold text-foreground mb-2">
            {selectedDate.toLocaleDateString('en-IN', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
          })}
          </h4>
          {calendarDays.find((day) => day.date.toDateString() === selectedDate.toDateString())?.meal ?
        <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-lg overflow-hidden">
                <AppImage
              src={calendarDays.find((day) => day.date.toDateString() === selectedDate.toDateString())!.meal!.image}
              alt={calendarDays.find((day) => day.date.toDateString() === selectedDate.toDateString())!.meal!.alt}
              className="w-full h-full object-cover" />

              </div>
              <div>
                <p className="font-medium text-foreground">
                  {calendarDays.find((day) => day.date.toDateString() === selectedDate.toDateString())!.meal!.name}
                </p>
                <p className="text-sm text-muted-foreground">
                  by {calendarDays.find((day) => day.date.toDateString() === selectedDate.toDateString())!.meal!.provider}
                </p>
              </div>
            </div> :

        <p className="text-muted-foreground">No meal scheduled for this day</p>
        }
        </div>
      }
    </div>);

};

export default MealCalendar;