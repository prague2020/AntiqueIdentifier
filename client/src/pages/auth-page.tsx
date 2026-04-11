// Referenced from blueprint:javascript_auth_all_persistance
import { useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import { Redirect, useSearch, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { insertUserSchema } from "@shared/schema";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Loader2, Sparkles, Shield, TrendingUp, ArrowLeft, CheckCircle2, XCircle } from "lucide-react";

const loginSchema = z.object({
  username: z.string().min(1, "Username is required"),
  password: z.string().min(1, "Password is required"),
});

const passwordRules = [
  { id: "length",    label: "At least 8 characters",       test: (p: string) => p.length >= 8 },
  { id: "uppercase", label: "One uppercase letter (A–Z)",  test: (p: string) => /[A-Z]/.test(p) },
  { id: "lowercase", label: "One lowercase letter (a–z)",  test: (p: string) => /[a-z]/.test(p) },
  { id: "number",    label: "One number (0–9)",            test: (p: string) => /[0-9]/.test(p) },
  { id: "special",   label: "One special character (!@#$…)", test: (p: string) => /[^A-Za-z0-9]/.test(p) },
];

const strongPasswordSchema = z
  .string()
  .min(8, "At least 8 characters required")
  .regex(/[A-Z]/, "Must contain an uppercase letter")
  .regex(/[a-z]/, "Must contain a lowercase letter")
  .regex(/[0-9]/, "Must contain a number")
  .regex(/[^A-Za-z0-9]/, "Must contain a special character");

const registerSchema = insertUserSchema
  .extend({
    password: strongPasswordSchema,
    confirmPassword: z.string().min(1, "Please confirm your password"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

function PasswordChecklist({ password, confirmPassword }: { password: string; confirmPassword: string }) {
  const hasStarted = password.length > 0;
  if (!hasStarted) return null;

  const allRulesMet = passwordRules.every((r) => r.test(password));
  const passwordsMatch = confirmPassword.length > 0 && password === confirmPassword;

  return (
    <div className="rounded-md border bg-muted/40 p-3 space-y-1.5 text-sm mt-1">
      {passwordRules.map((rule) => {
        const passed = rule.test(password);
        return (
          <div key={rule.id} className="flex items-center gap-2">
            {passed ? (
              <CheckCircle2 className="h-4 w-4 text-green-500 shrink-0" data-testid={`check-${rule.id}-pass`} />
            ) : (
              <XCircle className="h-4 w-4 text-destructive shrink-0" data-testid={`check-${rule.id}-fail`} />
            )}
            <span className={passed ? "text-green-700 dark:text-green-400" : "text-muted-foreground"}>
              {rule.label}
            </span>
          </div>
        );
      })}
      {confirmPassword.length > 0 && (
        <div className="flex items-center gap-2 border-t pt-1.5 mt-1">
          {passwordsMatch ? (
            <CheckCircle2 className="h-4 w-4 text-green-500 shrink-0" data-testid="check-match-pass" />
          ) : (
            <XCircle className="h-4 w-4 text-destructive shrink-0" data-testid="check-match-fail" />
          )}
          <span className={passwordsMatch ? "text-green-700 dark:text-green-400" : "text-muted-foreground"}>
            Passwords match
          </span>
        </div>
      )}
    </div>
  );
}

export default function AuthPage() {
  const { user, isLoading, loginMutation, registerMutation } = useAuth();
  const searchString = useSearch();
  const searchParams = new URLSearchParams(searchString);
  const redirectTo = searchParams.get("redirect") || "/identify";
  const tabParam = searchParams.get("tab");

  const [activeTab, setActiveTab] = useState(tabParam === "register" ? "register" : "login");

  const loginForm = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: { username: "", password: "" },
  });

  const registerForm = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      username: "",
      password: "",
      confirmPassword: "",
      email: "",
      firstName: "",
      lastName: "",
      accountType: "individual" as const,
    },
  });

  const watchedPassword = useWatch({ control: registerForm.control, name: "password" }) ?? "";
  const watchedConfirm  = useWatch({ control: registerForm.control, name: "confirmPassword" }) ?? "";

  const passwordValid = passwordRules.every((r) => r.test(watchedPassword));
  const passwordsMatch = watchedPassword === watchedConfirm && watchedConfirm.length > 0;
  const canSubmit = passwordValid && passwordsMatch;

  if (user) return <Redirect to={redirectTo} />;

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  function onLogin(data: z.infer<typeof loginSchema>) {
    loginMutation.mutate({ username: data.username, password: data.password });
  }

  function onRegister(data: z.infer<typeof registerSchema>) {
    registerMutation.mutate({
      username: data.username,
      password: data.password,
      email: data.email,
      firstName: data.firstName,
      lastName: data.lastName,
      accountType: data.accountType,
    });
  }

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* Left side — Forms */}
      <div className="flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <div className="mb-4">
            <Link href="/identify">
              <Button variant="ghost" size="sm" className="gap-2" data-testid="button-back-home">
                <ArrowLeft className="h-4 w-4" />
                Back to Home
              </Button>
            </Link>
          </div>
          <div className="mb-8 text-center">
            <h1 className="text-3xl font-bold mb-2">Welcome to Metti Art</h1>
            <p className="text-muted-foreground">AI-powered antique marketplace</p>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="login" data-testid="tab-login">Login</TabsTrigger>
              <TabsTrigger value="register" data-testid="tab-register">Register</TabsTrigger>
            </TabsList>

            {/* ── Login ── */}
            <TabsContent value="login">
              <Card>
                <CardHeader>
                  <CardTitle>Login</CardTitle>
                  <CardDescription>Enter your credentials to access your account</CardDescription>
                </CardHeader>
                <CardContent>
                  <Form {...loginForm}>
                    <form onSubmit={loginForm.handleSubmit(onLogin)} className="space-y-4">
                      <FormField
                        control={loginForm.control}
                        name="username"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Username</FormLabel>
                            <FormControl>
                              <Input {...field} data-testid="input-login-username" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={loginForm.control}
                        name="password"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Password</FormLabel>
                            <FormControl>
                              <Input type="password" {...field} data-testid="input-login-password" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <Button
                        type="submit"
                        className="w-full"
                        disabled={loginMutation.isPending}
                        data-testid="button-login"
                      >
                        {loginMutation.isPending ? (
                          <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Logging in...</>
                        ) : "Login"}
                      </Button>
                    </form>
                  </Form>
                </CardContent>
              </Card>
            </TabsContent>

            {/* ── Register ── */}
            <TabsContent value="register">
              <Card>
                <CardHeader>
                  <CardTitle>Create an Account</CardTitle>
                  <CardDescription>Join the Metti Art community</CardDescription>
                </CardHeader>
                <CardContent>
                  <Form {...registerForm}>
                    <form onSubmit={registerForm.handleSubmit(onRegister)} className="space-y-4">
                      <FormField
                        control={registerForm.control}
                        name="username"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Username</FormLabel>
                            <FormControl>
                              <Input {...field} data-testid="input-register-username" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <div className="grid grid-cols-2 gap-4">
                        <FormField
                          control={registerForm.control}
                          name="firstName"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>First Name</FormLabel>
                              <FormControl>
                                <Input {...field} data-testid="input-register-firstname" />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={registerForm.control}
                          name="lastName"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Last Name</FormLabel>
                              <FormControl>
                                <Input {...field} data-testid="input-register-lastname" />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                      <FormField
                        control={registerForm.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email</FormLabel>
                            <FormControl>
                              <Input type="email" {...field} data-testid="input-register-email" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={registerForm.control}
                        name="password"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Password</FormLabel>
                            <FormControl>
                              <Input type="password" {...field} data-testid="input-register-password" />
                            </FormControl>
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={registerForm.control}
                        name="confirmPassword"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Confirm Password</FormLabel>
                            <FormControl>
                              <Input type="password" {...field} data-testid="input-register-confirm-password" />
                            </FormControl>
                          </FormItem>
                        )}
                      />

                      <PasswordChecklist password={watchedPassword} confirmPassword={watchedConfirm} />

                      <Button
                        type="submit"
                        className="w-full"
                        disabled={registerMutation.isPending || !canSubmit}
                        data-testid="button-register"
                      >
                        {registerMutation.isPending ? (
                          <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Creating account...</>
                        ) : "Create Account"}
                      </Button>
                    </form>
                  </Form>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      {/* Right side — Hero */}
      <div className="hidden lg:flex items-center justify-center bg-primary/5 p-8">
        <div className="max-w-md space-y-8">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-primary/10 rounded-lg">
                <Sparkles className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold">AI-Powered Identification</h3>
                <p className="text-sm text-muted-foreground">
                  Upload a photo and let AI identify and value your antiques instantly
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-3 bg-primary/10 rounded-lg">
                <TrendingUp className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold">Buy &amp; Sell</h3>
                <p className="text-sm text-muted-foreground">
                  Access a curated marketplace of authentic antiques and collectibles
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-3 bg-primary/10 rounded-lg">
                <Shield className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold">Secure Transactions</h3>
                <p className="text-sm text-muted-foreground">
                  Safe payments and verified sellers for peace of mind
                </p>
              </div>
            </div>
          </div>
          <blockquote className="border-l-4 border-primary pl-4 italic text-muted-foreground">
            "Take a picture / AI does the rest"
          </blockquote>
        </div>
      </div>
    </div>
  );
}
