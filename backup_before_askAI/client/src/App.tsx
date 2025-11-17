import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

import { SignInDevonT } from "@/pages/SignInDevonT";
import { Register } from "@/pages/Register";
import { Homepage } from "@/pages/Homepage";
import { HomepageEstabraq } from "@/pages/HomepageEstabraq";
import { Notifications } from "@/pages/Notifications";
import { SystemUpdates } from "@/pages/SystemUpdates";
import { Quiz } from "@/pages/Quiz";
import { QuizResults } from "@/pages/QuizResults";
import { StudyPlan } from "@/pages/StudyPlan";
import { Calendar } from "@/pages/Calendar";
import { RemoveReminder } from "@/pages/RemoveReminder";
import { AddReminder } from "@/pages/AddReminder";
import { AddReminderDate } from "@/pages/AddReminderDate";
import Community from "@/pages/Community";
import Profile from "@/pages/Profile";
import AdminHome from "@/pages/AdminHome";
import AdminReports from "@/pages/AdminReports";
import AdminQuiz from "@/pages/AdminQuiz";
import AdminQuizEdit from "@/pages/AdminQuizEdit";
import AdminNotify from "@/pages/AdminNotify";
import AdminAIFilter from "@/pages/AdminAIFilter";
import { RemindersProvider } from "@/contexts/RemindersContext";

function Router() {
  return (
    <Switch>
      {/* Add pages below */}
      <Route path="/" component={SignInDevonT} />
      <Route path="/register" component={Register} />
      <Route path="/takequiz" component={Homepage} />
      <Route path="/quiz" component={Quiz} />
      <Route path="/quiz-results" component={QuizResults} />
      <Route path="/home" component={HomepageEstabraq} />
      <Route path="/notifications" component={Notifications} />
      <Route path="/study-plan" component={StudyPlan} />
      <Route path="/calendar" component={Calendar} />
      <Route path="/add-reminder" component={AddReminder} />
      <Route path="/add-reminder/date" component={AddReminderDate} />
      <Route path="/remove-reminder" component={RemoveReminder} />
      <Route path="/community" component={Community} />
      <Route path="/profile" component={Profile} />
      <Route path="/update/100241" component={SystemUpdates} />
      <Route path="/admin/home" component={AdminHome} />
      <Route path="/admin/reports" component={AdminReports} />
      <Route path="/admin/quiz" component={AdminQuiz} />
      <Route path="/admin/quiz/:id" component={AdminQuizEdit} />
      <Route path="/admin/notify" component={AdminNotify} />
      <Route path="/admin/ai-filter" component={AdminAIFilter} />
      <Route path="/signin" component={SignInDevonT} />
      {/* Fallback to 404 */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <RemindersProvider>
          <Toaster />
          <Router />
        </RemindersProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
