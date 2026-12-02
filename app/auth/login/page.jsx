"use client"

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { supabase } from '@/services/supaBaseClient';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Eye, EyeOff, Loader2 } from 'lucide-react';

const Login = () => {
    const router = useRouter();
    const [formData, setFormData] = useState({
        email: '',
        password: '',
    });
    const [errors, setErrors] = useState({});
    const [isLoading, setIsLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const review = {
        name: 'Aarav Mehta',
        handle: '@aarav_mehta',
        role: 'Product Designer, QRA',
        quote: 'QRA makes interview practice feel focused and real. The AI questions, feedback, and resume-based prompts help me prepare faster every day.',
    };

    useEffect(() => {
        const checkAuthStatus = async () => {
            const { data: { session } } = await supabase.auth.getSession();

            if (session) {
                router.replace('/dashboard');
            }
        };

        checkAuthStatus();
    }, [router]);

    const clearError = (field) => {
        setErrors(prev => {
            if (!prev[field]) {
                return prev;
            }

            const nextErrors = { ...prev };
            delete nextErrors[field];
            return nextErrors;
        });
    };

    const handleInputChange = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
        clearError(field);
    };

    const handleLogin = async (event) => {
        event.preventDefault();

        const nextErrors = {};

        if (!formData.email.trim()) {
            nextErrors.email = 'Email is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
            nextErrors.email = 'Please enter a valid email';
        }

        if (!formData.password) {
            nextErrors.password = 'Password is required';
        }

        if (Object.keys(nextErrors).length > 0) {
            setErrors(nextErrors);
            return;
        }

        setIsLoading(true);
        setErrors({});

        try {
            const { error } = await supabase.auth.signInWithPassword({
                email: formData.email.trim(),
                password: formData.password,
            });

            if (error) {
                setErrors({ general: error.message || 'Failed to log in. Please try again.' });
                return;
            }

            router.replace('/dashboard');
        } catch (error) {
            console.error('Login error:', error);
            setErrors({ general: 'Something went wrong. Please try again.' });
        } finally {
            setIsLoading(false);
        }
    };

    const signInWithGoogle = async () => {
        setIsLoading(true);

        try {
            const { error } = await supabase.auth.signInWithOAuth({
                provider: 'google',
                options: {
                    redirectTo: `${window.location.origin}/dashboard`,
                },
            });

            if (error) {
                setErrors({ google: error.message });
            }
        } catch (error) {
            console.error('Google sign-in error:', error);
            setErrors({ google: 'Failed to sign in with Google' });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="grid min-h-screen w-full bg-background text-foreground lg:grid-cols-[500px_1fr] xl:grid-cols-[540px_1fr]">
            {/* Left Panel */}
            <div className="flex flex-col justify-between bg-background-secondary px-6 py-6 sm:px-9 lg:border-r lg:border-border">
                {/* Top Brand */}
                <div>
                    <Link href="/" className="inline-flex items-center gap-2 text-foreground transition-opacity hover:opacity-85">
                        <img src="/logo2.png" alt="QRA Logo" className="h-7 w-auto object-contain" />
                        <span className="text-base font-semibold tracking-tight">QRA</span>
                    </Link>
                </div>

                {/* Centered Form Container */}
                <div className="mx-auto flex w-full max-w-[384px] flex-1 flex-col justify-center py-10">
                    <div className="mb-7">
                        <h1 className="text-[26px] font-semibold tracking-tight text-foreground">Welcome back</h1>
                        <p className="mt-1 text-sm text-muted-foreground">Sign in to your account</p>
                    </div>

                    {(errors.general || errors.google) && (
                        <Alert className="mb-5 border-destructive/30 bg-destructive/10 text-destructive">
                            <AlertDescription className="text-destructive">
                                {errors.general || errors.google}
                            </AlertDescription>
                        </Alert>
                    )}

                    {/* OAuth Button (Secondary) */}
                    <Button
                        variant="secondary"
                        type="button"
                        onClick={signInWithGoogle}
                        disabled={isLoading}
                        className="flex h-10 w-full items-center justify-center gap-2.5 rounded-md border border-border text-sm font-medium shadow-none"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-4 w-4">
                            <path
                                d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"
                                fill="currentColor"
                            />
                        </svg>
                        <span>Continue with Google</span>
                    </Button>

                    {/* Divider */}
                    <div className="relative my-5 flex items-center">
                        <div className="w-full border-t border-border" />
                        <span className="px-3 text-xs text-muted-foreground">or</span>
                        <div className="w-full border-t border-border" />
                    </div>

                    {/* Email / Password Form */}
                    <form onSubmit={handleLogin} className="space-y-4">
                        <div className="space-y-1.5">
                            <label htmlFor="email" className="block text-xs font-medium text-foreground/80">
                                Email
                            </label>
                            <Input
                                id="email"
                                type="email"
                                placeholder="you@example.com"
                                value={formData.email}
                                onChange={(e) => handleInputChange('email', e.target.value.toLowerCase().trim())}
                                disabled={isLoading}
                                required
                                autoComplete="email"
                                className="h-10 rounded-md border-input-border bg-input text-sm text-foreground placeholder:text-muted-foreground/60 focus-visible:border-ring focus-visible:ring-1 focus-visible:ring-ring/40"
                            />
                            {errors.email && (
                                <p className="text-xs text-destructive">{errors.email}</p>
                            )}
                        </div>

                        <div className="space-y-1.5">
                            <div className="flex items-center justify-between">
                                <label htmlFor="password" className="block text-xs font-medium text-foreground/80">
                                    Password
                                </label>
                                <Link href="/auth/signup" className="text-xs text-muted-foreground transition-colors hover:text-foreground">
                                    Forgot password?
                                </Link>
                            </div>
                            <div className="relative">
                                <Input
                                    id="password"
                                    type={showPassword ? 'text' : 'password'}
                                    placeholder="••••••••"
                                    value={formData.password}
                                    onChange={(e) => handleInputChange('password', e.target.value)}
                                    disabled={isLoading}
                                    required
                                    autoComplete="current-password"
                                    className="h-10 rounded-md border-input-border bg-input pr-10 text-sm text-foreground placeholder:text-muted-foreground/60 focus-visible:border-ring focus-visible:ring-1 focus-visible:ring-ring/40"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(prev => !prev)}
                                    disabled={isLoading}
                                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                                    className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-muted-foreground transition-colors hover:text-foreground"
                                >
                                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                </button>
                            </div>
                            {errors.password && (
                                <p className="text-xs text-destructive">{errors.password}</p>
                            )}
                        </div>

                        <Button
                            type="submit"
                            disabled={isLoading || !formData.email || !formData.password}
                            className="btn-primary mt-2 h-10 w-full rounded-md text-sm font-medium shadow-none disabled:opacity-50"
                        >
                            {isLoading ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    Signing in...
                                </>
                            ) : (
                                'Sign in'
                            )}
                        </Button>
                    </form>

                    <p className="mt-6 text-center text-xs text-muted-foreground">
                        Don&apos;t have an account?{' '}
                        <Link href="/auth/signup" className="text-link underline underline-offset-4 transition-colors hover:text-link-hover">
                            Sign up
                        </Link>
                    </p>
                </div>

                {/* Footer Legal */}
                <div className="mx-auto max-w-[384px] pb-2 text-center text-[11px] leading-relaxed text-muted-foreground">
                    By continuing, you agree to QRA&apos;s{' '}
                    <a href="#" className="underline underline-offset-2 transition-colors hover:text-foreground">
                        Terms of Service
                    </a>{' '}
                    and{' '}
                    <a href="#" className="underline underline-offset-2 transition-colors hover:text-foreground">
                        Privacy Policy
                    </a>
                    , and to receive periodic emails with updates.
                </div>
            </div>

            {/* Right Panel */}
            <div className="relative hidden flex-col justify-center overflow-hidden bg-background p-12 lg:flex">
                {/* Floating Testimonial */}
                <div className="relative z-10 mx-auto flex max-w-[580px] flex-col justify-center px-6">
                    <div className="relative">
                        <span
                            aria-hidden="true"
                            className="pointer-events-none absolute -left-6 -top-10 select-none font-serif text-[76px] leading-none text-foreground/10"
                        >
                            &ldquo;
                        </span>
                        <p className="relative z-10 text-[25px] font-normal leading-[1.5] tracking-[-0.015em] text-foreground/90">
                            {review.quote}
                        </p>
                    </div>

                    <div className="mt-8 flex items-center gap-3.5">
                        <div className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-secondary text-sm font-semibold text-secondary-foreground">
                            {review.name.charAt(0)}
                        </div>
                        <div className="flex flex-col">
                            <span className="text-sm font-medium text-foreground">{review.name}</span>
                            <span className="text-xs text-muted-foreground">{review.role}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
