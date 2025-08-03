"use client";

import { Event, isEventLocked, formatEventDate } from '@/lib/supabase';

interface EventCardProps {
  event: Event;
  userTier: string;
  onEventAction: (action: 'register' | 'details', eventId: string) => void;
  onUpgradeClick: () => void;
}

export function EventCard({ event, userTier, onEventAction, onUpgradeClick }: EventCardProps) {
  const isLocked = isEventLocked(event.tier, userTier);
  const { date, time } = formatEventDate(event.event_date);

  return (
    <div className={`event-card ${isLocked ? 'locked' : ''}`}>
      <div className="event-image">
        <img 
          src={event.image_url} 
          alt={event.title} 
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.style.display = 'none';
            const fallback = target.nextElementSibling as HTMLElement;
            if (fallback) fallback.style.display = 'flex';
          }}
        />
        <div style={{ 
          display: 'none', 
          width: '100%', 
          height: '100%', 
          alignItems: 'center', 
          justifyContent: 'center', 
          background: 'rgba(245, 158, 11, 0.08)', 
          color: '#6b7280' 
        }}>
          <i className="fas fa-image" style={{ fontSize: '2rem' }}></i>
        </div>
        {isLocked && (
          <div className="lock-overlay">
            <i className="fas fa-lock"></i>
            <span>Upgrade to {event.tier}</span>
          </div>
        )}
      </div>
      <div className="event-content">
        <div className="event-header">
          <div>
            <h3 className="event-title">{event.title}</h3>
            <div className={`tier-badge tier-${event.tier}`}>
              {event.tier.charAt(0).toUpperCase() + event.tier.slice(1)}
            </div>
          </div>
        </div>
        <p className="event-description">{event.description}</p>
        <div className="event-details">
          <div className="event-detail">
            <i className="fas fa-calendar"></i>
            <span>{date} at {time}</span>
          </div>
          <div className="event-detail">
            <i className="fas fa-map-marker-alt"></i>
            <span>{event.location}</span>
          </div>
          <div className="event-detail">
            <i className="fas fa-dollar-sign"></i>
            <span className={`event-price ${event.price === 0 ? 'free' : ''}`}>
              {event.price === 0 ? 'Free' : `$${event.price}`}
            </span>
          </div>
        </div>
        {isLocked ? (
          <div className="upgrade-prompt">
            <p>Upgrade your tier to access this event</p>
            <button className="btn btn--primary btn--sm" onClick={onUpgradeClick}>
              <i className="fas fa-crown"></i>
              Upgrade Now
            </button>
          </div>
        ) : (
          <div className="event-actions">
            <button 
              className="btn btn--primary" 
              onClick={() => onEventAction('register', event.id)}
            >
              <i className="fas fa-ticket-alt mr-2"></i>
              Register
            </button>
            <button 
              className="btn btn--outline" 
              onClick={() => onEventAction('details', event.id)}
            >
              <i className="fas fa-info-circle mr-2"></i>
              Details
            </button>
          </div>
        )}
      </div>
    </div>
  );
} 