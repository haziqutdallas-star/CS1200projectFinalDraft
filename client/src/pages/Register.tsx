import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { useLocation } from "wouter";
import { useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertUserSchema, type InsertUser } from "@shared/schema";

export const Register = (): JSX.Element => {
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const form = useForm<InsertUser>({
    resolver: zodResolver(insertUserSchema),
    mode: "onChange",
    defaultValues: {
      email: "",
      password: "",
      firstName: "",
      lastName: "",
    },
  });

  const registerMutation = useMutation({
    mutationFn: async (userData: InsertUser) => {
      return await apiRequest("POST", "/api/register", userData);
    },
    onSuccess: async () => {
      // Invalidate and refetch session to ensure user is logged in
      await queryClient.invalidateQueries({ queryKey: ["/api/auth/session"] });
      await queryClient.refetchQueries({ queryKey: ["/api/auth/session"] });
      
      toast({
        title: "Registration successful",
        description: "Your account has been created!",
      });
      setLocation("/home");
    },
    onError: (error: any) => {
      toast({
        title: "Registration failed",
        description: error.message || "An error occurred during registration",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (values: InsertUser) => {
    registerMutation.mutate(values);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <main className="overflow-hidden [background:url(../figmaAssets/sign-in--devon-t-.png)_50%_50%_/_cover] w-[375px] h-[812px] relative shadow-xl">
        <button
          onClick={() => setLocation("/")}
          data-testid="back-button"
          className="absolute top-[60px] left-[20px] text-[#8fb9ff] hover:text-[#7aa8ee] transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m15 18-6-6 6-6"/>
          </svg>
        </button>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="inline-flex flex-col items-center gap-6 px-6 py-0 absolute top-[calc(50.00%+4px)] left-[calc(50.00%)] translate-x-[-50%] translate-y-[-50%]">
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
                        disabled={registerMutation.isPending}
                        data-testid="register-email-input"
                        className="h-10 px-4 py-2 bg-white rounded-lg border border-solid border-[#e0e0e0] [font-family:'Inter',Helvetica] font-normal text-[#828282] text-sm tracking-[0] leading-[19.6px]"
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
                        disabled={registerMutation.isPending}
                        data-testid="register-password-input"
                        className="h-10 px-4 py-2 bg-white rounded-lg border border-solid border-[#e0e0e0] [font-family:'Inter',Helvetica] font-normal text-[#828282] text-sm tracking-[0] leading-[19.6px]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage className="text-xs text-red-600" />
                  </FormItem>
                )}
              />

              <div className="flex gap-[10px] w-full relative">
                <FormField
                  control={form.control}
                  name="firstName"
                  render={({ field }) => (
                    <FormItem className="flex-1">
                      <FormControl>
                        <Input
                          type="text"
                          placeholder="First Name"
                          disabled={registerMutation.isPending}
                          data-testid="register-firstname-input"
                          className="h-10 px-4 py-2 bg-white rounded-lg border border-solid border-[#e0e0e0] [font-family:'Inter',Helvetica] font-normal text-[#828282] text-sm tracking-[0] leading-[19.6px]"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage className="text-xs text-red-600" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="lastName"
                  render={({ field }) => (
                    <FormItem className="flex-1">
                      <FormControl>
                        <Input
                          type="text"
                          placeholder="Last Name"
                          disabled={registerMutation.isPending}
                          data-testid="register-lastname-input"
                          className="h-10 px-4 py-2 bg-white rounded-lg border border-solid border-[#e0e0e0] [font-family:'Inter',Helvetica] font-normal text-[#828282] text-sm tracking-[0] leading-[19.6px]"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage className="text-xs text-red-600" />
                    </FormItem>
                  )}
                />
              </div>

              <Button
                type="submit"
                disabled={registerMutation.isPending}
                data-testid="register-button"
                className="h-10 w-full bg-[#90baff] hover:bg-[#7aa8ee] rounded-lg [font-family:'Inter',Helvetica] font-medium text-white text-sm tracking-[0] leading-[19.6px]"
              >
                {registerMutation.isPending ? "Creating account..." : "Register"}
              </Button>
            </div>
          </form>
        </Form>

        <div className="absolute flex flex-col items-center gap-0.5 leading-[1.5] left-[59px] not-italic text-[#90baff] text-center top-[190px]">
          <p className="font-[Inter] font-semibold text-base">
            Create an account
          </p>
          <p className="font-[Inter] font-normal text-sm w-[256px] whitespace-pre-wrap">
            Enter your email to sign up for this app
          </p>
        </div>

        <h1 className="absolute top-[150px] left-[calc(50.00%)] h-9 flex items-center justify-center [font-family:'Inter',Helvetica] font-semibold text-black text-2xl text-center tracking-[-0.24px] leading-9 whitespace-nowrap translate-x-[-50%] translate-y-[-50%]">
          StudyUp
        </h1>

        <img
          className="absolute top-px left-0 w-[375px] h-11"
          alt="Status bar"
          src="/figmaAssets/status-bar.svg"
        />

        <div className="absolute top-[18px] left-[50%] translate-x-[-50%] w-[190px] h-[130px] flex items-center justify-center">
          <img
            className="absolute w-[120px] h-[120px] z-10"
            alt="Shape set"
            src="/figmaAssets/shape-set.svg"
          />
          <img
            className="absolute top-0 w-[190px] h-[130px] object-contain z-20"
            alt="StudyUp brain logo"
            src="/figmaAssets/image-3.png"
          />
        </div>

        <div className="absolute left-[calc(50.00%_-_188px)] -bottom-px w-[375px] h-[34px] flex items-end justify-center">
          <div className="mb-2 w-[134px] h-[5px] ml-px bg-black rounded-[100px]" />
        </div>
      </main>
    </div>
  );
};
