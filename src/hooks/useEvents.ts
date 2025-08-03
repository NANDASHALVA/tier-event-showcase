"use client";

import { useState, useEffect, useCallback } from 'react';
import { Event, filterEventsByTier, searchEvents, sortEvents, formatEventDate, isEventLocked, fetchEventsFromSupabase } from '@/lib/supabase';

interface UseEventsProps {
  userTier: string;
}

export function useEvents({ userTier }: UseEventsProps) {
  const [events, setEvents] = useState<Event[]>([]);
  const [filteredEvents, setFilteredEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortType, setSortType] = useState('date');

  // Load and filter events based on user tier
  const loadEvents = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      // Fetch events from Supabase
      const allEvents = await fetchEventsFromSupabase();
      
      // Filter events by tier
      const tierFilteredEvents = filterEventsByTier(userTier);
      setEvents(tierFilteredEvents);
      setFilteredEvents(tierFilteredEvents);
    } catch (err) {
      setError('Failed to load events. Please try again.');
      console.error('Error loading events:', err);
    } finally {
      setLoading(false);
    }
  }, [userTier]);

  // Handle search
  const handleSearch = useCallback((query: string) => {
    setSearchQuery(query);
    
    if (!query.trim()) {
      setFilteredEvents(events);
      return;
    }

    const searchedEvents = searchEvents(events, query);
    const sortedEvents = sortEvents(searchedEvents, sortType);
    setFilteredEvents(sortedEvents);
  }, [events, sortType]);

  // Handle sort
  const handleSort = useCallback((newSortType: string) => {
    setSortType(newSortType);
    const sortedEvents = sortEvents(filteredEvents, newSortType);
    setFilteredEvents(sortedEvents);
  }, [filteredEvents]);

  // Handle event actions
  const handleEventAction = useCallback((action: 'register' | 'details', eventId: string) => {
    const event = events.find(e => e.id === eventId);
    if (!event) return;

    if (action === 'register') {
      // Show success message (you can implement a toast system)
      console.log(`Successfully registered for ${event.title}!`);
    } else if (action === 'details') {
      console.log(`Opening details for ${event.title}...`);
    }
  }, [events]);

  // Check if event is locked for current user
  const isLocked = useCallback((eventTier: string) => {
    return isEventLocked(eventTier, userTier);
  }, [userTier]);

  // Format event date
  const formatDate = useCallback((dateString: string) => {
    return formatEventDate(dateString);
  }, []);

  // Reload events when user tier changes
  useEffect(() => {
    loadEvents();
  }, [loadEvents]);

  // Update filtered events when search or sort changes
  useEffect(() => {
    if (searchQuery.trim()) {
      const searchedEvents = searchEvents(events, searchQuery);
      const sortedEvents = sortEvents(searchedEvents, sortType);
      setFilteredEvents(sortedEvents);
    } else {
      const sortedEvents = sortEvents(events, sortType);
      setFilteredEvents(sortedEvents);
    }
  }, [events, searchQuery, sortType]);

  return {
    events: filteredEvents,
    loading,
    error,
    searchQuery,
    sortType,
    handleSearch,
    handleSort,
    handleEventAction,
    isLocked,
    formatDate,
    reloadEvents: loadEvents
  };
} 