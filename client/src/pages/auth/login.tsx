import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLocation } from "wouter";
import { loginSchema } from "@shared/schema";
import type { LoginRequest } from "@shared/schema";
import { useLogin } from "@/hooks/use-auth";
import { useStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useEffect } from "react";

export default function Login() {
  const { mutate, isPending } = useLogin();
  const { user } = useStore();
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (user?.role === "admin") {
      setLocation("/admin");
    }
  }, [user, setLocation]);

  const form = useForm<LoginRequest>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  function onSubmit(data: LoginRequest) {
    mutate(data);
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-secondary/30 px-4 py-12">
      <div className="w-full max-w-md bg-card rounded-2xl p-8 md:p-10 shadow-xl shadow-black/5 border border-border">
        <div className="text-center mb-10">
          <h1 className="font-display text-3xl font-medium mb-2 text-foreground">Admin Access</h1>
          <p className="text-muted-foreground text-sm">Please log in to manage products and store settings.</p>
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input type="email" placeholder="admin@luxefurniture.com" className="h-12" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Password</FormLabel>
                  <FormControl>
                    <Input type="password" placeholder="••••••••" className="h-12" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <Button type="submit" className="w-full h-12 text-base font-medium mt-4" disabled={isPending}>
              {isPending ? "Authenticating..." : "Log In"}
            </Button>
          </form>
        </Form>
      </div>
    </div>
  );
}
