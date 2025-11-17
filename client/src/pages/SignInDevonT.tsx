import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { useLocation } from "wouter";
import { useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, type LoginUser } from "@shared/schema";
import { GoogleAccountPicker, type GoogleAccount } from "@/components/GoogleAccountPicker";

export const SignInDevonT = (): JSX.Element => {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [showGooglePicker, setShowGooglePicker] = useState(false);

  const form = useForm<LoginUser>({
    resolver: zodResolver(loginSchema),
    mode: "onChange",
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const loginMutation = useMutation({
    mutationFn: async (credentials: LoginUser) => {
      return await apiRequest("POST", "/api/login", credentials);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/auth/session"] });
      toast({
        title: "Login successful",
        description: "Welcome back!",
      });
      setLocation("/home");
    },
    onError: (error: any) => {
      toast({
        title: "Login failed",
        description: error.message || "Invalid email or password",
        variant: "destructive",
      });
    },
  });

  const googleDemoLoginMutation = useMutation({
    mutationFn: async (email: string) => {
      return await apiRequest("POST", "/api/auth/google-demo", { email });
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["/api/auth/session"] });
      await queryClient.refetchQueries({ queryKey: ["/api/auth/session"] });
      toast({
        title: "Login successful",
        description: "Welcome to StudyUp!",
      });
      setLocation("/home");
    },
    onError: (error: any) => {
      toast({
        title: "Login failed",
        description: error.message || "Demo login failed",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (values: LoginUser) => {
    loginMutation.mutate(values);
  };

  const handleGoogleAccountSelect = (account: GoogleAccount) => {
    googleDemoLoginMutation.mutate(account.email);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <main className="overflow-hidden [background:url(../figmaAssets/sign-in--devon-t-.png)_50%_50%_/_cover] w-[375px] h-[812px] relative shadow-xl">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleSubmit)} className="inline-flex flex-col items-center gap-6 px-6 py-0 absolute top-[calc(50.00%_-_225px)] left-[calc(50.00%_-_188px)]">
          <header className="inline-flex flex-col items-center gap-0.5 relative flex-[0_0_auto]">
            <h2 className="relative w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-semibold text-[#8fb9ff] text-base text-center tracking-[0] leading-6 whitespace-nowrap">
              Login or Register
            </h2>
          </header>

          <div className="flex flex-col w-[327px] items-start gap-4 relative flex-[0_0_auto]">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem className="w-full">
                  <FormControl>
                    <Input
                      type="email"
                      placeholder="email@domain.com"
                      disabled={loginMutation.isPending}
                      data-testid="email-input"
                      className="h-10 px-4 py-2 bg-white rounded-lg border border-solid border-[#dfdfdf] [font-family:'Inter',Helvetica] font-normal text-[#828282] text-sm tracking-[0] leading-[19.6px]"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage className="text-xs text-red-600" />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem className="w-full">
                  <FormControl>
                    <Input
                      type="password"
                      placeholder="Password"
                      disabled={loginMutation.isPending}
                      data-testid="password-input"
                      className="h-10 px-4 py-2 bg-white rounded-lg border border-solid border-[#dfdfdf] [font-family:'Inter',Helvetica] font-normal text-[#828282] text-sm tracking-[0] leading-[19.6px]"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage className="text-xs text-red-600" />
                </FormItem>
              )}
            />

            <Button 
              type="submit" 
              disabled={loginMutation.isPending}
              data-testid="continue-button" 
              className="h-10 w-full bg-[#8fb9ff] hover:bg-[#7aa8ee] rounded-lg [font-family:'Inter',Helvetica] font-medium text-white text-sm tracking-[0] leading-[19.6px]"
            >
              {loginMutation.isPending ? "Signing in..." : "Continue"}
            </Button>
          </div>

          <div className="flex w-[327px] items-center justify-center gap-2 relative flex-[0_0_auto]">
            <Separator className="flex-1 bg-[#e6e6e6]" />

            <span className="relative w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-normal text-[#828282] text-sm text-center tracking-[0] leading-[19.6px] whitespace-nowrap">
              or
            </span>

            <Separator className="flex-1 bg-[#e6e6e6]" />
          </div>

          <div className="flex flex-col w-[327px] gap-3 relative">
            <Button
              variant="secondary"
              type="button"
              onClick={() => setShowGooglePicker(true)}
              disabled={googleDemoLoginMutation.isPending}
              data-testid="google-signin-button"
              className="h-10 w-full bg-[#eeeeee] hover:bg-[#e0e0e0] rounded-lg flex items-center justify-center gap-2"
            >
              <img
                className="w-5 h-5"
                alt="Google logo"
                src="/figmaAssets/logo-1.svg"
              />
              <span className="[font-family:'Inter',Helvetica] font-medium text-[#8fb9ff] text-sm tracking-[0] leading-[19.6px]">
                {googleDemoLoginMutation.isPending ? "Signing in..." : "Continue with Google"}
              </span>
            </Button>
            <p className="text-xs text-center text-muted-foreground">
              Demo Mode: Educational simulation only
            </p>
          </div>

          <GoogleAccountPicker
            open={showGooglePicker}
            onClose={() => setShowGooglePicker(false)}
            onSelectAccount={handleGoogleAccountSelect}
          />

          <button
            type="button"
            onClick={() => setLocation("/forgot-password")}
            data-testid="forgot-password-link"
            className="relative self-stretch [font-family:'Inter',Helvetica] font-normal text-[#8fb9ff] text-xs text-center tracking-[0] leading-[18px] underline bg-transparent border-none cursor-pointer"
          >
            Forgot password?
          </button>

          <p className="relative self-stretch [font-family:'Inter',Helvetica] font-normal text-[#828282] text-xs text-center tracking-[0] leading-[18px]">
            <span className="[font-family:'Inter',Helvetica] font-normal text-[#828282] text-xs tracking-[0] leading-[18px]">
              Don&apos;t have an account?{" "}
            </span>
            <button 
              type="button"
              onClick={() => setLocation("/register")} 
              data-testid="register-link" 
              className="font-bold underline bg-transparent border-none cursor-pointer"
            >
              Register here
            </button>
          </p>
        </form>
      </Form>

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
