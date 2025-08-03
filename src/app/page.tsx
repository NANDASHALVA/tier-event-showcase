"use client";

import { SignInButton, SignUpButton, UserButton, useUser } from "@clerk/nextjs";
import Link from "next/link";

export default function HomePage() {
  const { isSignedIn, user } = useUser();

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
                {isSignedIn ? (
                  <div className="user-section" id="userSection">
                    <div className="user-info">
                      <div className="user-tier" id="userTierBadge">
                        {user?.publicMetadata?.tier || 'Free'}
                      </div>
                      <span className="user-email" id="userEmail">
                        {user?.emailAddresses[0]?.emailAddress}
                      </span>
                    </div>
                    <UserButton />
                  </div>
                ) : (
                  <>
                    <SignInButton mode="modal">
                      <button className="btn btn--outline" id="signInBtn">Sign In</button>
                    </SignInButton>
                    <SignUpButton mode="modal">
                      <button className="btn btn--primary" id="signUpBtn">Sign Up</button>
                    </SignUpButton>
                  </>
                )}
              </div>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="main">
        {/* Landing Section */}
        <section className="hero" id="heroSection">
          <div className="container">
            <div className="hero-content">
              <h1 className="text-4xl font-bold mb-4 text-gray-900">Discover Premium Events</h1>
              <p className="text-lg text-gray-600 mb-6 max-w-2xl mx-auto">
                Access exclusive events based on your membership tier. Upgrade for premium experiences.
              </p>
              <div className="hero-actions">
                {isSignedIn ? (
                  <Link href="/events" className="btn btn--primary btn--lg">
                    View Your Events
                  </Link>
                ) : (
                  <>
                    <SignUpButton mode="modal">
                      <button className="btn btn--primary btn--lg" id="heroSignUpBtn">Get Started</button>
                    </SignUpButton>
                    <SignInButton mode="modal">
                      <button className="btn btn--outline btn--lg" id="heroSignInBtn">Sign In</button>
                    </SignInButton>
                  </>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Events Dashboard - Hidden by default, shown when user is signed in */}
        {isSignedIn && (
          <section className="dashboard" id="dashboardSection">
            <div className="container">
              <div className="dashboard-header">
                <div className="dashboard-title">
                  <h2 className="text-3xl font-bold mb-2">Your Events</h2>
                  <p className="text-gray-600">Discover events available to your tier</p>
                </div>
                <div className="dashboard-actions">
                  <Link href="/events" className="btn btn--secondary" id="upgradeBtn">
                    <i className="fas fa-crown"></i>
                    View Events
                  </Link>
                </div>
              </div>

              {/* Filters */}
              <div className="filters">
                <div className="filter-group">
                  <label className="form-label" htmlFor="sortSelect">Sort by:</label>
                  <select id="sortSelect" className="form-control">
                    <option value="date">Event Date</option>
                    <option value="price">Price</option>
                    <option value="tier">Tier</option>
                  </select>
                </div>
                <div className="filter-group">
                  <label className="form-label" htmlFor="searchInput">Search:</label>
                  <input type="text" id="searchInput" className="form-control" placeholder="Search events..." />
                </div>
              </div>

              {/* Loading State */}
              <div className="loading-grid" id="loadingState">
                <div className="event-card-skeleton"></div>
                <div className="event-card-skeleton"></div>
                <div className="event-card-skeleton"></div>
                <div className="event-card-skeleton"></div>
              </div>

              {/* Events Grid */}
              <div className="events-grid" id="eventsGrid">
                {/* Events will be populated by JavaScript */}
              </div>

              {/* Empty State */}
              <div className="empty-state hidden" id="emptyState">
                <i className="fas fa-calendar-times"></i>
                <h3>No events found</h3>
                <p>Try adjusting your search criteria or upgrade your tier for more events.</p>
              </div>
            </div>
          </section>
        )}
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
      <div className="success-message hidden" id="successMessage">
        <div className="success-content">
          <i className="fas fa-check-circle"></i>
          <span id="successText">Success!</span>
        </div>
      </div>
    </div>
  );
}
