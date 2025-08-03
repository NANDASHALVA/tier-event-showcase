"use client";

import { SignUp } from "@clerk/nextjs";
import Link from "next/link";

export default function SignUpPage() {
  return (
    <div className="bg-gray-50 text-gray-900 min-h-screen flex items-center justify-center">
      <div className="w-full max-w-md mx-auto">
        <div className="text-center mb-8">
          <Link href="/" className="logo inline-flex items-center gap-2 text-2xl font-bold text-blue-600 mb-4">
            <i className="fas fa-calendar-star"></i>
            <span>EventTier</span>
          </Link>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Join EventTier</h1>
          <p className="text-gray-600">Create an account to access exclusive events</p>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <SignUp 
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
            Already have an account?{" "}
            <Link href="/sign-in" className="link-btn">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
} 