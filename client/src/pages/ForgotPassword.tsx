import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useLocation } from "wouter";

export const ForgotPassword = (): JSX.Element => {
  const [, setLocation] = useLocation();
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <main className="overflow-hidden [background:url(../figmaAssets/sign-in--devon-t-.png)_50%_50%_/_cover] w-[375px] h-[812px] relative shadow-xl">
      <div className="inline-flex flex-col items-center gap-6 px-6 py-0 absolute top-[calc(50.00%_-_200px)] left-[calc(50.00%_-_188px)]">
        <header className="inline-flex flex-col items-center gap-0.5 relative flex-[0_0_auto]">
          <h2 className="relative w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-semibold text-[#8fb9ff] text-base text-center tracking-[0] leading-6 whitespace-nowrap">
            Reset Password
          </h2>
          <p className="relative w-[327px] [font-family:'Inter',Helvetica] font-normal text-[#828282] text-sm text-center tracking-[0] leading-[19.6px] mt-2">
            {submitted
              ? "Check your email for a password reset link"
              : "Enter your email address and we'll send you a link to reset your password"}
          </p>
        </header>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="flex flex-col w-[327px] items-start gap-4 relative flex-[0_0_auto]">
            <Input
              type="email"
              placeholder="email@domain.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              data-testid="forgot-password-email-input"
              className="h-10 px-4 py-2 bg-white rounded-lg border border-solid border-[#dfdfdf] [font-family:'Inter',Helvetica] font-normal text-[#828282] text-sm tracking-[0] leading-[19.6px]"
            />

            <Button
              type="submit"
              data-testid="send-reset-link-button"
              className="h-10 w-full bg-[#8fb9ff] hover:bg-[#7aa8ee] rounded-lg [font-family:'Inter',Helvetica] font-medium text-white text-sm tracking-[0] leading-[19.6px]"
            >
              Send Reset Link
            </Button>
          </form>
        ) : (
          <div className="flex flex-col w-[327px] items-center gap-4">
            <Button
              onClick={() => setLocation("/")}
              data-testid="back-to-login-button"
              className="h-10 w-full bg-[#8fb9ff] hover:bg-[#7aa8ee] rounded-lg [font-family:'Inter',Helvetica] font-medium text-white text-sm tracking-[0] leading-[19.6px]"
            >
              Back to Login
            </Button>
          </div>
        )}

        <button
          onClick={() => setLocation("/")}
          data-testid="cancel-link"
          className="relative self-stretch [font-family:'Inter',Helvetica] font-normal text-[#8fb9ff] text-xs text-center tracking-[0] leading-[18px] underline bg-transparent border-none cursor-pointer"
        >
          Back to login
        </button>
      </div>

      <h1 className="absolute top-[132px] left-[calc(50.00%_-_54px)] h-9 flex items-center justify-center [font-family:'Inter',Helvetica] font-semibold text-black text-2xl text-center tracking-[-0.24px] leading-9 whitespace-nowrap">
        StudyUp
      </h1>

      <img
        className="absolute top-px left-0 w-[375px] h-11"
        alt="Status bar"
        src="/figmaAssets/status-bar.svg"
      />

      <img
        className="absolute top-[18px] left-[120px] w-[120px] h-[120px]"
        alt="Shape set"
        src="/figmaAssets/shape-set.svg"
      />

      <img
        className="absolute top-0 left-[87px] w-[190px] h-[177px] object-cover"
        alt="StudyUp brain logo"
        src="/figmaAssets/image-3.png"
      />

      <div className="absolute left-[calc(50.00%_-_188px)] -bottom-px w-[375px] h-[34px] flex items-end justify-center">
        <div className="mb-2 w-[134px] h-[5px] ml-px bg-black rounded-[100px]" />
      </div>
      </main>
    </div>
  );
};
