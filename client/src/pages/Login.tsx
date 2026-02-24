import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, type LoginRequest } from "@shared/schema";
import { useLogin } from "@/hooks/use-auth";
import { Lock } from "lucide-react";

export default function Login() {
  const { mutate: login, isPending } = useLogin();

  const form = useForm<LoginRequest>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" }
  });

  const onSubmit = (data: LoginRequest) => {
    login(data);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1 flex items-center justify-center bg-background py-20 px-4">
        <div className="w-full max-w-md bg-card p-10 rounded-3xl shadow-2xl border border-border/50 relative overflow-hidden">
          {/* Decorative element */}
          <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary/5 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-secondary/30 rounded-full blur-3xl"></div>

          <div className="relative z-10 text-center mb-8">
            <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 text-primary">
              <Lock className="w-8 h-8" />
            </div>
            <h1 className="font-display text-3xl font-bold text-foreground mb-2">Admin Access</h1>
            <p className="text-muted-foreground">Sign in to manage store inventory.</p>
          </div>

          <form onSubmit={form.handleSubmit(onSubmit)} className="relative z-10 space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">Email</label>
              <Input 
                {...form.register("email")} 
                type="email" 
                placeholder="satyasainalam@gmail.com" 
                className="bg-muted/50 border-0 h-12 px-4"
              />
              {form.formState.errors.email && (
                <p className="text-destructive text-sm mt-1">{form.formState.errors.email.message}</p>
              )}
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Password</label>
              <Input 
                {...form.register("password")} 
                type="password" 
                placeholder="••••••••" 
                className="bg-muted/50 border-0 h-12 px-4"
              />
              {form.formState.errors.password && (
                <p className="text-destructive text-sm mt-1">{form.formState.errors.password.message}</p>
              )}
            </div>

            <Button 
              type="submit" 
              className="w-full h-12 text-base font-semibold mt-4"
              disabled={isPending}
            >
              {isPending ? "Authenticating..." : "Sign In"}
            </Button>
          </form>
          
          <div className="mt-8 text-center text-sm text-muted-foreground relative z-10">
            <p>Admin: satyasainalam@gmail.com / @satya1711</p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
