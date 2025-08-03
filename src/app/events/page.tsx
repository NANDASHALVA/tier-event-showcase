"use client";

import { useUser } from "@clerk/nextjs";
import { useState } from "react";
import { UserButton } from "@clerk/nextjs";
import Link from "next/link";
import { useEvents } from "@/hooks/useEvents";
import { EventCard } from "@/components/EventCard";
import { SuccessMessage } from "@/components/SuccessMessage";

export default function EventsPage() {
  const { user, isLoaded } = useUser();
  const [showSuccess, setShowSuccess] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);

  // Get user tier from Clerk metadata
  const userTier = user?.publicMetadata?.tier as string || 'free';

  const {
    events,
    loading,
    error,
    searchQuery,
    sortType,
    handleSearch,
    handleSort,
    handleEventAction,
    isLocked,
    formatDate,
    reloadEvents
  } = useEvents({ userTier });

  const showSuccessMessage = (message: string) => {
    setSuccessMessage(message);
    setShowSuccess(true);
  };

  const handleEventActionWithSuccess = (action: 'register' | 'details', eventId: string) => {
    const event = events.find(e => e.id === eventId);
    if (!event) return;

    if (action === 'register') {
      showSuccessMessage(`Successfully registered for ${event.title}!`);
    } else if (action === 'details') {
      showSuccessMessage(`Opening details for ${event.title}...`);
    }
    
    handleEventAction(action, eventId);
  };

  const handleUpgradeClick = () => {
    setShowUpgradeModal(true);
  };

  const handleTierUpgrade = async (newTier: string) => {
    try {
      // Call the API to update user tier
      const response = await fetch('/api/update-tier', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ tier: newTier }),
      });

      if (response.ok) {
        showSuccessMessage(`Successfully upgraded to ${newTier.charAt(0).toUpperCase() + newTier.slice(1)}!`);
        setShowUpgradeModal(false);
        // Reload events with new tier
        reloadEvents();
      } else {
        showSuccessMessage('Failed to upgrade tier. Please try again.');
      }
    } catch (err) {
      console.error('Error upgrading tier:', err);
      showSuccessMessage('Failed to upgrade tier. Please try again.');
    }
  };

  if (!isLoaded) {
    return (
      <div className="bg-gray-50 text-gray-900 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="relative">
            <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-200 border-t-blue-500 mx-auto"></div>
          </div>
          <p className="mt-6 text-gray-600 text-lg font-medium">Loading your events...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="bg-gray-50 text-gray-900 min-h-screen flex items-center justify-center">
        <div className="text-center max-w-md mx-auto">
          <div className="w-20 h-20 bg-red-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
            <i className="fas fa-exclamation-triangle text-white text-2xl"></i>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Access Denied</h1>
          <p className="text-gray-600 mb-8 text-lg">Please sign in to view your personalized events.</p>
          <Link href="/" className="btn btn--primary btn--lg">
            Go Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 text-gray-900">
      {/* Header */}
      <header className="header">
        <div className="container">
          <div className="header-content">
            <div className="logo">
              <i className="fas fa-calendar-star"></i>
              <span>EventTier</span>
            </div>
            <nav className="nav" id="mainNav">
              <div className="nav-links" id="authSection">
                <Link href="/" className="btn btn--outline">
                  <i className="fas fa-home mr-2"></i>
                  Home
                </Link>
                <div className="user-section" id="userSection">
                  <div className="user-info">
                    <div className="user-tier" id="userTierBadge">
                      {userTier.charAt(0).toUpperCase() + userTier.slice(1)}
                    </div>
                    <span className="user-email" id="userEmail">
                      {user?.emailAddresses[0]?.emailAddress}
                    </span>
                  </div>
                  <UserButton />
                </div>
              </div>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="main">
        {/* Events Dashboard */}
        <section className="dashboard" id="dashboardSection">
          <div className="container">
            <div className="dashboard-header">
              <div className="dashboard-title">
                <h2 className="text-3xl font-bold mb-2">Your Events</h2>
                <p className="text-gray-600">Discover events available to your tier</p>
              </div>
              <div className="dashboard-actions">
                <button className="btn btn--secondary" id="upgradeBtn" onClick={handleUpgradeClick}>
                  <i className="fas fa-crown"></i>
                  Upgrade Tier
                </button>
              </div>
            </div>

            {/* Filters */}
            <div className="filters">
              <div className="filter-group">
                <label className="form-label" htmlFor="sortSelect">Sort by:</label>
                <select 
                  id="sortSelect" 
                  className="form-control"
                  value={sortType}
                  onChange={(e) => handleSort(e.target.value)}
                >
                  <option value="date">Event Date</option>
                  <option value="price">Price</option>
                  <option value="tier">Tier</option>
                </select>
              </div>
              <div className="filter-group">
                <label className="form-label" htmlFor="searchInput">Search:</label>
                <input 
                  type="text" 
                  id="searchInput" 
                  className="form-control" 
                  placeholder="Search events..." 
                  value={searchQuery}
                  onChange={(e) => handleSearch(e.target.value)}
                />
              </div>
            </div>

            {/* Loading State */}
            {loading && (
              <div className="loading-grid" id="loadingState">
                <div className="event-card-skeleton"></div>
                <div className="event-card-skeleton"></div>
                <div className="event-card-skeleton"></div>
                <div className="event-card-skeleton"></div>
              </div>
            )}

            {/* Error State */}
            {error && (
              <div className="text-center py-16">
                <div className="w-20 h-20 bg-red-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                  <i className="fas fa-exclamation-triangle text-white text-2xl"></i>
                </div>
                <p className="text-red-600 mb-6 text-lg">{error}</p>
                <button onClick={reloadEvents} className="btn btn--primary">
                  <i className="fas fa-refresh mr-2"></i>
                  Try Again
                </button>
              </div>
            )}

            {/* Empty State */}
            {!loading && !error && events.length === 0 && (
              <div className="empty-state" id="emptyState">
                <i className="fas fa-calendar-times"></i>
                <h3>No events found</h3>
                <p>Try adjusting your search criteria or upgrade your tier for more events.</p>
              </div>
            )}

            {/* Events Grid */}
            {!loading && !error && events.length > 0 && (
              <div className="events-grid" id="eventsGrid">
                {events.map((event) => (
                  <EventCard
                    key={event.id}
                    event={event}
                    userTier={userTier}
                    onEventAction={handleEventActionWithSuccess}
                    onUpgradeClick={handleUpgradeClick}
                  />
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-info">
              <div className="logo">
                <i className="fas fa-calendar-star"></i>
                <span>EventTier</span>
              </div>
              <p>Premium events for every tier.</p>
            </div>
            <div className="footer-links">
              <a href="#" target="_blank">About</a>
              <a href="#" target="_blank">Privacy</a>
              <a href="#" target="_blank">Terms</a>
              <a href="#" target="_blank">Support</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Success Message */}
      <SuccessMessage
        message={successMessage}
        show={showSuccess}
        onHide={() => setShowSuccess(false)}
      />

      {/* Tier Upgrade Modal */}
      {showUpgradeModal && (
        <div className="modal">
          <div className="modal-overlay" onClick={() => setShowUpgradeModal(false)}></div>
          <div className="modal-content">
            <div className="modal-header">
              <h3 className="text-xl font-semibold">Upgrade Your Tier</h3>
              <button className="btn-close" onClick={() => setShowUpgradeModal(false)}>
                <i className="fas fa-times"></i>
              </button>
            </div>
            <div className="modal-body">
              <div className="tier-options">
                <h4 className="text-lg font-semibold mb-4 text-center">Select Your New Tier</h4>
                <div className="tier-grid">
                  <div className="tier-option" onClick={() => handleTierUpgrade('silver')}>
                    <div className="tier-badge tier-silver">Silver</div>
                    <div className="tier-price">$29/month</div>
                    <div className="tier-features">
                      <p>• Access to Silver events</p>
                      <p>• All Free events included</p>
                      <p>• Priority support</p>
                    </div>
                  </div>
                  <div className="tier-option" onClick={() => handleTierUpgrade('gold')}>
                    <div className="tier-badge tier-gold">Gold</div>
                    <div className="tier-price">$79/month</div>
                    <div className="tier-features">
                      <p>• Access to Gold events</p>
                      <p>• All Silver & Free events</p>
                      <p>• VIP experiences</p>
                    </div>
                  </div>
                  <div className="tier-option" onClick={() => handleTierUpgrade('platinum')}>
                    <div className="tier-badge tier-platinum">Platinum</div>
                    <div className="tier-price">$199/month</div>
                    <div className="tier-features">
                      <p>• Access to all events</p>
                      <p>• Exclusive experiences</p>
                      <p>• Concierge service</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
} 