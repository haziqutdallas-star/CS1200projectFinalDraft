import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link, useLocation } from "wouter";
import { TermsAndConditionsModal } from "@/components/TermsAndConditionsModal";

export const Register = (): JSX.Element => {
  const [, setLocation] = useLocation();
  const [isTermsModalOpen, setIsTermsModalOpen] = useState(false);
  return (
    <main className="min-h-screen w-full bg-gradient-to-b from-blue-50 via-white to-blue-50 flex flex-col overflow-x-hidden">
      {/* Status Bar */}
      <div className="w-full h-11 flex items-center justify-center bg-white/80 backdrop-blur-sm">
        <img
          className="h-full w-full max-w-md object-contain"
          alt="Status bar"
          src="/figmaAssets/status-bar.svg"
        />
      </div>

      {/* Logo */}
      <div className="flex flex-col items-center justify-center py-6">
        <h1 className="font-inter font-semibold text-black text-2xl text-center tracking-tight">
          StudyUp
        </h1>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center px-6 py-4">
        <div className="w-full max-w-sm flex flex-col gap-6">
          {/* Header */}
          <header className="flex flex-col items-center gap-0.5">
            <h2 className="font-inter font-semibold text-[#8fb9ff] text-base text-center">
              Create an account
            </h2>
            <p className="font-inter text-[#8fb9ff] text-sm text-center">
              Enter your email to sign up for this app
            </p>
          </header>

          {/* Registration Form */}
          <div className="flex flex-col gap-4">
            <Input
              type="email"
              placeholder="email@domain.com"
              className="h-10 px-4 py-2 bg-white rounded-lg border border-[#e0e0e0] font-inter text-sm"
            />

            <Input
              type="password"
              placeholder="Password"
              className="h-10 px-4 py-2 bg-white rounded-lg border border-[#e0e0e0] font-inter text-sm"
            />

            {/* First Name and Last Name in a row */}
            <div className="flex gap-4">
              <Input
                type="text"
                placeholder="First Name"
                className="h-10 px-4 py-2 bg-white rounded-lg border border-[#e0e0e0] font-inter text-sm flex-1"
              />

              <Input
                type="text"
                placeholder="Last Name"
                className="h-10 px-4 py-2 bg-white rounded-lg border border-[#e0e0e0] font-inter text-sm flex-1"
              />
            </div>

            <Button 
              onClick={() => setLocation("/takequiz")}
              className="h-10 w-full bg-[#8fb9ff] hover:bg-[#7aa8ee] active:bg-[#6a97dd] rounded-lg font-inter font-medium text-white text-sm transition-colors"
            >
              Register
            </Button>
          </div>

          {/* Terms & Privacy */}
          <p className="font-inter text-[#828282] text-xs text-center leading-relaxed">
            By clicking register, you agree to our{" "}
            <button 
              onClick={() => setIsTermsModalOpen(true)}
              className="text-[#8fb9ff] bg-transparent border-none cursor-pointer underline hover:text-[#7aa8ee]"
              data-testid="button-open-terms"
            >
              Terms of Service
            </button>
            {" "}and{" "}
            <button 
              onClick={() => setIsTermsModalOpen(true)}
              className="text-[#8fb9ff] bg-transparent border-none cursor-pointer underline hover:text-[#7aa8ee]"
              data-testid="button-open-privacy"
            >
              Privacy Policy
            </button>
          </p>

          {/* Back to Login Link */}
          <p className="font-inter text-[#828282] text-xs text-center">
            Already have an account?{" "}
            <Link href="/">
              <button className="font-bold underline bg-transparent border-none cursor-pointer hover:text-[#6a6a6a] text-[#828282]">
                Sign in here
              </button>
            </Link>
          </p>
        </div>
      </div>

      {/* Bottom Indicator */}
      <div className="w-full h-8 flex items-center justify-center pb-2">
        <div className="w-[134px] h-[5px] bg-black rounded-full" />
      </div>

      <TermsAndConditionsModal 
        isOpen={isTermsModalOpen} 
        onClose={() => setIsTermsModalOpen(false)} 
      />
    </main>
  );
};
