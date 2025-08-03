"use client";

import { SignIn } from "@clerk/nextjs";
import Link from "next/link";

export default function SignInPage() {
  return (
    <div className="bg-gray-50 text-gray-900 min-h-screen flex items-center justify-center">
      <div className="w-full max-w-md mx-auto">
        <div className="text-center mb-8">
          <Link href="/" className="logo inline-flex items-center gap-2 text-2xl font-bold text-blue-600 mb-4">
            <i className="fas fa-calendar-star"></i>
            <span>EventTier</span>
          </Link>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Welcome Back</h1>
          <p className="text-gray-600">Sign in to access your personalized events</p>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <SignIn 
            appearance={{
              elements: {
                formButtonPrimary: 'btn btn--primary btn--full-width',
                card: 'bg-transparent shadow-none border-none p-0',
                headerTitle: 'hidden',
                headerSubtitle: 'hidden',
                socialButtonsBlockButton: 'btn btn--outline btn--full-width mb-3',
                dividerLine: 'bg-gray-200',
                dividerText: 'text-gray-500 text-sm',
                formFieldInput: 'form-control',
                formFieldLabel: 'form-label',
                footerActionLink: 'link-btn',
                footerActionText: 'text-sm text-gray-600'
              }
            }}
            redirectUrl="/events"
          />
        </div>
        
        <div className="text-center mt-6">
          <p className="text-gray-600 text-sm">
            Don't have an account?{" "}
            <Link href="/sign-up" className="link-btn">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
} 