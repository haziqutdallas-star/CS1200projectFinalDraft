import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SignInDevonT } from "@/pages/SignInDevonT";
import { Register } from "@/pages/Register";
import { ForgotPassword } from "@/pages/ForgotPassword";
import { Homepage } from "@/pages/Homepage";
import Chat from "@/pages/Chat";
import { Calendar } from "@/pages/Calendar";
import { AddReminder } from "@/pages/AddReminder";
import { AddReminderDate } from "@/pages/AddReminderDate";
import { RemoveReminder } from "@/pages/RemoveReminder";
import Community from "@/pages/Community";
import { Quiz } from "@/pages/Quiz";
import { QuizResults } from "@/pages/QuizResults";
import Profile from "@/pages/Profile";
import { Notifications } from "@/pages/Notifications";
import { StudyPlan } from "@/pages/StudyPlan";
import NotFound from "@/pages/not-found";
import { SystemUpdates } from "@/pages/SystemUpdates";

// This is our app, it is what gives our link on the top the unique pages.

function Router() {
  return (
    <Switch>
      <Route path="/" component={SignInDevonT} />
      <Route path="/register" component={Register} />
      <Route path="/forgot-password" component={ForgotPassword} />
      <Route path="/home" component={Homepage} />
      <Route path="/chat" component={Chat} />
      <Route path="/askai" component={Chat} />
      <Route path="/calendar" component={Calendar} />
      <Route path="/add-reminder" component={AddReminder} />
      <Route path="/add-reminder/date" component={AddReminderDate} />
      <Route path="/remove-reminder" component={RemoveReminder} />
      <Route path="/community" component={Community} />
      <Route path="/quiz" component={Quiz} />
      <Route path="/quiz-results" component={QuizResults} />
      <Route path="/profile" component={Profile} />
      <Route path="/notifications" component={Notifications} />
      <Route path="/study-plan" component={StudyPlan} />
      <Route path="/update/100241" component={SystemUpdates} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
