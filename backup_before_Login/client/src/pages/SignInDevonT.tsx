import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Link, useLocation } from "wouter";
import { TermsAndConditionsModal } from "@/components/TermsAndConditionsModal";

export const SignInDevonT = (): JSX.Element => {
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

      {/* Logo Section */}
      <div className="flex flex-col items-center justify-center py-6 relative">
        <div className="relative w-32 h-32">
          <img
            className="absolute inset-0 w-full h-full"
            alt="Shape set"
            src="/figmaAssets/shape-set.svg"
          />
          <img
            className="absolute -top-4 left-1/2 -translate-x-1/2 w-48 h-44 object-cover"
            alt="StudyUp brain logo"
            src="/figmaAssets/image-3.png"
          />
        </div>
        <h1 className="mt-2 font-inter font-semibold text-black text-2xl text-center tracking-tight">
          StudyUp
        </h1>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center px-6 py-4">
        <div className="w-full max-w-sm flex flex-col gap-6">
          <header className="flex flex-col items-center gap-0.5">
            <h2 className="font-inter font-semibold text-[#8fb9ff] text-base text-center">
              Login or Register
            </h2>
          </header>

          {/* Email & Password Form */}
          <div className="flex flex-col gap-4">
            <Input
              type="email"
              placeholder="email@domain.com"
              className="h-10 px-4 py-2 bg-white rounded-lg border border-[#dfdfdf] font-inter text-sm"
            />

            <Input
              type="password"
              placeholder="Password"
              className="h-10 px-4 py-2 bg-white rounded-lg border border-[#dfdfdf] font-inter text-sm"
            />

            <Button
              onClick={() => setLocation("/home")}
              className="h-10 w-full bg-[#8fb9ff] hover:bg-[#7aa8ee] active:bg-[#6a97dd] rounded-lg font-inter font-medium text-white text-sm transition-colors"
            >
              Continue
            </Button>
          </div>

          {/* Divider */}
          <div className="flex items-center justify-center gap-2">
            <Separator className="flex-1 bg-[#e6e6e6]" />
            <span className="font-inter text-[#828282] text-sm">or</span>
            <Separator className="flex-1 bg-[#e6e6e6]" />
          </div>

          {/* Social Login Buttons */}
          <div className="flex flex-col gap-3">
            <Button
              onClick={() => setLocation("/home")}
              variant="secondary"
              className="h-10 w-full bg-[#eeeeee] hover:bg-[#e0e0e0] active:bg-[#d5d5d5] rounded-lg flex items-center justify-center gap-2 transition-colors"
            >
              <img
                className="w-5 h-5"
                alt="Google logo"
                src="/figmaAssets/logo-1.svg"
              />
              <span className="font-inter font-medium text-[#8fb9ff] text-sm">
                Continue with Google
              </span>
            </Button>

            <Button
              onClick={() => setLocation("/home")}
              variant="secondary"
              className="h-10 w-full bg-[#eeeeee] hover:bg-[#e0e0e0] active:bg-[#d5d5d5] rounded-lg flex items-center justify-center gap-2 transition-colors"
            >
              <img
                className="w-5 h-5"
                alt="Apple logo"
                src="/figmaAssets/logo.png"
              />
              <span className="font-inter font-medium text-[#8fb9ff] text-sm">
                Continue with Apple
              </span>
            </Button>
          </div>

          {/* Register Link */}
          <p className="font-inter text-[#828282] text-xs text-center">
            Don&apos;t have an account?{" "}
            <Link href="/register">
              <button className="font-bold underline bg-transparent border-none cursor-pointer hover:text-[#6a6a6a] text-[#828282]">
                Register here
              </button>
            </Link>
          </p>

          {/* Terms & Privacy */}
          <p className="font-inter text-[#828282] text-xs text-center leading-relaxed">
            By clicking continue, you agree to our{" "}
            <button
              onClick={() => setIsTermsModalOpen(true)}
              className="text-[#8fb9ff] bg-transparent border-none cursor-pointer underline hover:text-[#7aa8ee]"
              data-testid="button-open-terms"
            >
              Terms of Service
            </button>{" "}
            and{" "}
            <button
              onClick={() => setIsTermsModalOpen(true)}
              className="text-[#8fb9ff] bg-transparent border-none cursor-pointer underline hover:text-[#7aa8ee]"
              data-testid="button-open-privacy"
            >
              Privacy Policy
            </button>
          </p>
        </div>

        {/* Admin Mode Button */}
        <div className="w-full max-w-sm mt-8">
          <Button
            onClick={() => setLocation("/admin/home")}
            className="h-10 w-full bg-[#8fb9ff] hover:bg-[#7aa8ee] active:bg-[#6a97dd] rounded-lg font-inter font-medium text-white text-sm transition-colors"
            data-testid="button-admin-mode"
          >
            Admin Mode
          </Button>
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
