"use client"

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { supabase } from '@/services/supaBaseClient';
import { useAuthValidation, useAuthTimer } from '../_components/useAuthValidation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { InputOTP, InputOTPGroup, InputOTPSlot } from '@/components/ui/input-otp';
import { ArrowLeft, CheckCircle, Eye, EyeOff, Loader2 } from 'lucide-react';

const Signup = () => {
    const router = useRouter();
    const [currentStep, setCurrentStep] = useState('input');
    const [formData, setFormData] = useState({
        email: '',
        otp: '',
        userName: '',
        password: '',
        confirmPassword: ''
    });
    const [errors, setErrors] = useState({});
    const [isLoading, setIsLoading] = useState(false);
    const [success, setSuccess] = useState('');
    const [otpSent, setOtpSent] = useState(false);
    const [existingUser, setExistingUser] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const { validateEmail, validatePassword } = useAuthValidation();
    const { timer, setTimer } = useAuthTimer();

    const review = {
        name: 'Aarav Mehta',
        handle: '@aarav_mehta',
        role: 'Product Designer, QRA',
        quote: 'QRA keeps interview prep simple. The platform gives me realistic interview questions, quick feedback, and a clear place to improve every session.',
    };

    const clearErrors = (field = null) => {
        if (field) {
            setErrors(prev => ({ ...prev, [field]: '' }));
        } else {
            setErrors({});
        }
        if (errors.general) {
            setErrors(prev => ({ ...prev, general: '' }));
        }
    };

    const handleInputChange = (field, value) => {
        setFormData(prev => {
            const nextFormData = { ...prev, [field]: value };

            if (field === 'password' || field === 'confirmPassword') {
                const password = field === 'password' ? value : nextFormData.password;
                const confirmPassword = field === 'confirmPassword' ? value : nextFormData.confirmPassword;

                setErrors(prevErrors => {
                    const nextErrors = { ...prevErrors };

                    if (nextErrors.confirmPassword) {
                        delete nextErrors.confirmPassword;
                    }

                    if (password && confirmPassword && password !== confirmPassword) {
                        nextErrors.confirmPassword = 'Password do not match';
                    }

                    return nextErrors;
                });
            }

            return nextFormData;
        });

        if (field !== 'password' && field !== 'confirmPassword') {
            clearErrors(field);
        }
    };

    // OAuth Login
    const signInWithGoogle = async () => {
        setIsLoading(true);
        try {
            const { error } = await supabase.auth.signInWithOAuth({
                provider: 'google',
                options: {
                    redirectTo: `${window.location.origin}/dashboard`
                }
            });
            if (error) {
                setErrors({ google: error.message });
            }
        } catch (error) {
            console.error('Google sign-in error:', error);
            setErrors({ google: 'Failed to sign in with Google' });
        }
        setIsLoading(false);
    };

    // Send OTP via API
    const sendOTP = async () => {
        const newErrors = {};

        if (!formData.email) {
            newErrors.email = 'Email is required';
        } else if (!validateEmail(formData.email)) {
            newErrors.email = 'Please enter a valid email';
        }

        setErrors(newErrors);
        if (Object.keys(newErrors).length > 0) return;

        setIsLoading(true);
        setSuccess('');
        setErrors({});

        try {
            const response = await fetch('/api/send-otp', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email: formData.email }),
            });

            const data = await response.json();

            if (response.ok) {
                setOtpSent(true);
                setExistingUser(Boolean(data.existingUser));
                setSuccess('OTP sent successfully to your email!');
                setCurrentStep('otp');
                setTimer(60);
            } else {
                setErrors({ general: data.error || 'Failed to send OTP. Please try again.' });
            }
        } catch (error) {
            console.error('Error sending OTP:', error);
            setErrors({ general: 'Network error. Please check your connection and try again.' });
        }

        setIsLoading(false);
    };

    // Verify OTP
    const verifyOTP = async () => {
        if (!formData.otp || formData.otp.length !== 6) {
            setErrors({ otp: 'Please enter a valid 6-digit OTP' });
            return;
        }

        setIsLoading(true);
        setErrors({});

        try {
            const response = await fetch('/api/verify-otp', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    email: formData.email,
                    otp: formData.otp
                }),
            });

            const data = await response.json();

            if (response.ok) {
                setSuccess('Email verified successfully!');
                setCurrentStep('userdetails');
            } else {
                setErrors({ otp: data.error || 'Invalid OTP. Please try again.' });
            }
        } catch (error) {
            console.error('Error verifying OTP:', error);
            setErrors({ otp: 'Network error. Please check your connection and try again.' });
        }

        setIsLoading(false);
    };

    const handleUserDetailsSubmit = async () => {
        if (!formData.userName.trim()) {
            setErrors({ userName: 'Please enter your name' });
            return;
        }

        if (formData.userName.trim().length < 2) {
            setErrors({ userName: 'Name must be at least 2 characters long' });
            return;
        }

        if (formData.userName.trim().length > 50) {
            setErrors({ userName: 'Name must be less than 50 characters' });
            return;
        }

        if (!formData.password) {
            setErrors({ password: 'Password is required' });
            return;
        }

        if (!validatePassword(formData.password)) {
            setErrors({ password: 'Password must be at least 8 characters and include uppercase, lowercase, and a number.' });
            return;
        }

        if (!formData.confirmPassword) {
            setErrors({ confirmPassword: 'Please confirm your password' });
            return;
        }

        if (formData.password !== formData.confirmPassword) {
            setErrors({ confirmPassword: 'Passwords do not match' });
            return;
        }

        setIsLoading(true);
        setErrors({});

        try {
            const response = await fetch('/api/register-user', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    email: formData.email,
                    password: formData.password,
                    name: formData.userName.trim(),
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                setErrors({ general: data.error || 'Failed to create account. Please try again.' });
                return;
            }

            const { error: signInError } = await supabase.auth.signInWithPassword({
                email: formData.email,
                password: formData.password,
            });

            if (signInError) {
                setErrors({ general: signInError.message || 'Account created, but login failed. Please try again.' });
                return;
            }

            router.replace('/dashboard');
        } catch (error) {
            console.error('Error saving user details:', error);
            setErrors({ general: error?.message || 'Something went wrong while creating the account. Please try again.' });
        }

        setIsLoading(false);
    };

    const resendOTP = async () => {
        setFormData(prev => ({ ...prev, otp: '' }));
        setErrors({});
        setSuccess('');
        setTimer(0);

        await sendOTP();
    };

    const goBack = () => {
        if (currentStep === 'otp') {
            setCurrentStep('input');
            setFormData(prev => ({ ...prev, otp: '' }));
            setTimer(0);
            setOtpSent(false);
        } else if (currentStep === 'userdetails') {
            setCurrentStep('input');
            setFormData(prev => ({
                ...prev,
                userName: '',
                password: '',
                confirmPassword: ''
            }));
        }
        setErrors({});
        setSuccess('');
    };

    const handleOtpChange = (value) => {
        const numericValue = value.replace(/\D/g, '').slice(0, 6);
        handleInputChange('otp', numericValue);
    };

    const getStepTitle = () => {
        switch (currentStep) {
            case 'input':
                return 'Get started';
            case 'otp':
                return 'Verify your email';
            case 'userdetails':
                return 'Complete your profile';
            default:
                return 'Sign up';
        }
    };

    const getStepDescription = () => {
        switch (currentStep) {
            case 'input':
                return 'Create your QRA account to start interview practice';
            case 'otp':
                return `We've sent a 6-digit code to ${formData.email}`;
            case 'userdetails':
                return 'Tell us your name and set a password to finish';
            default:
                return '';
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
                        <h1 className="text-[26px] font-semibold tracking-tight text-foreground">{getStepTitle()}</h1>
                        <p className="mt-1 text-sm text-muted-foreground">{getStepDescription()}</p>
                    </div>

                    {success && (
                        <Alert className="mb-5 border-primary/30 bg-primary/10 text-foreground">
                            <CheckCircle className="h-4 w-4 text-primary" />
                            <AlertDescription className="text-foreground">{success}</AlertDescription>
                        </Alert>
                    )}

                    {(errors.general || errors.google) && (
                        <Alert className="mb-5 border-destructive/30 bg-destructive/10 text-destructive">
                            <AlertDescription className="text-destructive">
                                {errors.general || errors.google}
                            </AlertDescription>
                        </Alert>
                    )}

                    {/* Step 1: Email / OAuth */}
                    {currentStep === 'input' && (
                        <>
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

                            <div className="relative my-5 flex items-center">
                                <div className="w-full border-t border-border" />
                                <span className="px-3 text-xs text-muted-foreground">or</span>
                                <div className="w-full border-t border-border" />
                            </div>

                            <div className="space-y-4">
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
                                        className="h-10 rounded-md border-input-border bg-input text-sm text-foreground placeholder:text-muted-foreground/60 focus-visible:border-ring focus-visible:ring-1 focus-visible:ring-ring/40"
                                    />
                                    {errors.email && (
                                        <p className="text-xs text-destructive">{errors.email}</p>
                                    )}
                                </div>

                                <Button
                                    onClick={sendOTP}
                                    disabled={isLoading || !formData.email}
                                    type="button"
                                    className="btn-primary h-10 w-full rounded-md text-sm font-medium shadow-none disabled:opacity-50"
                                >
                                    {isLoading ? (
                                        <>
                                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                            Sending...
                                        </>
                                    ) : (
                                        'Sign up'
                                    )}
                                </Button>
                            </div>

                            <p className="mt-6 text-center text-xs text-muted-foreground">
                                Have an account?{' '}
                                <Link href="/auth/login" className="text-link underline underline-offset-4 transition-colors hover:text-link-hover">
                                    Sign in
                                </Link>
                            </p>
                        </>
                    )}

                    {/* Step 2: OTP Verification */}
                    {currentStep === 'otp' && (
                        <div className="space-y-5">
                            <button
                                onClick={goBack}
                                type="button"
                                className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
                            >
                                <ArrowLeft className="h-3.5 w-3.5" />
                                Back to email
                            </button>

                            <div className="space-y-2">
                                <label className="block text-xs font-medium text-foreground/80">
                                    Enter 6-digit code
                                </label>
                                <div className="flex justify-center py-1">
                                    <InputOTP
                                        value={formData.otp}
                                        onChange={handleOtpChange}
                                        maxLength={6}
                                        className="text-foreground caret-foreground"
                                    >
                                        <InputOTPGroup className="gap-2">
                                            {[0, 1, 2, 3, 4, 5].map((index) => (
                                                <InputOTPSlot
                                                    key={index}
                                                    index={index}
                                                    className="h-11 w-11 rounded-md border border-input-border bg-input text-base text-foreground first:rounded-md last:rounded-md"
                                                />
                                            ))}
                                        </InputOTPGroup>
                                    </InputOTP>
                                </div>
                                {errors.otp && (
                                    <p className="text-center text-xs text-destructive">{errors.otp}</p>
                                )}
                            </div>

                            <Button
                                onClick={verifyOTP}
                                disabled={isLoading || formData.otp.length !== 6}
                                type="button"
                                className="btn-primary h-10 w-full rounded-md text-sm font-medium shadow-none disabled:opacity-50"
                            >
                                {isLoading ? (
                                    <>
                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                        Verifying...
                                    </>
                                ) : (
                                    'Verify Code'
                                )}
                            </Button>

                            <p className="text-center text-xs text-muted-foreground">
                                {timer > 0 ? (
                                    <span>Resend code in {timer}s</span>
                                ) : (
                                    <button
                                        onClick={resendOTP}
                                        disabled={isLoading}
                                        type="button"
                                        className="text-link underline underline-offset-4 transition-colors hover:text-link-hover"
                                    >
                                        Resend Code
                                    </button>
                                )}
                            </p>
                        </div>
                    )}

                    {/* Step 3: User Details */}
                    {currentStep === 'userdetails' && (
                        <div className="space-y-4">
                            <button
                                onClick={goBack}
                                type="button"
                                className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
                            >
                                <ArrowLeft className="h-3.5 w-3.5" />
                                Back
                            </button>

                            <div className="space-y-1.5">
                                <label htmlFor="userName" className="block text-xs font-medium text-foreground/80">
                                    Full Name
                                </label>
                                <Input
                                    id="userName"
                                    type="text"
                                    placeholder="Enter your full name"
                                    value={formData.userName}
                                    onChange={(e) => handleInputChange('userName', e.target.value)}
                                    disabled={isLoading}
                                    maxLength={50}
                                    autoComplete="name"
                                    className="h-10 rounded-md border-input-border bg-input text-sm text-foreground placeholder:text-muted-foreground/60 focus-visible:border-ring focus-visible:ring-1 focus-visible:ring-ring/40"
                                />
                                {errors.userName && (
                                    <p className="text-xs text-destructive">{errors.userName}</p>
                                )}
                            </div>

                            <div className="space-y-1.5">
                                <label htmlFor="password" className="block text-xs font-medium text-foreground/80">
                                    Password
                                </label>
                                <div className="relative">
                                    <Input
                                        id="password"
                                        type={showPassword ? 'text' : 'password'}
                                        placeholder="••••••••"
                                        value={formData.password}
                                        onChange={(e) => handleInputChange('password', e.target.value)}
                                        disabled={isLoading}
                                        maxLength={50}
                                        autoComplete="new-password"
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

                            <div className="space-y-1.5">
                                <label htmlFor="confirmPassword" className="block text-xs font-medium text-foreground/80">
                                    Confirm Password
                                </label>
                                <div className="relative">
                                    <Input
                                        id="confirmPassword"
                                        type={showConfirmPassword ? 'text' : 'password'}
                                        placeholder="••••••••"
                                        value={formData.confirmPassword}
                                        onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                                        disabled={isLoading}
                                        maxLength={50}
                                        autoComplete="new-password"
                                        className="h-10 rounded-md border-input-border bg-input pr-10 text-sm text-foreground placeholder:text-muted-foreground/60 focus-visible:border-ring focus-visible:ring-1 focus-visible:ring-ring/40"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowConfirmPassword(prev => !prev)}
                                        disabled={isLoading}
                                        aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
                                        className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-muted-foreground transition-colors hover:text-foreground"
                                    >
                                        {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                    </button>
                                </div>
                                {errors.confirmPassword && (
                                    <p className="text-xs text-destructive">{errors.confirmPassword}</p>
                                )}
                            </div>

                            <Button
                                onClick={handleUserDetailsSubmit}
                                disabled={isLoading || !formData.userName.trim() || formData.userName.trim().length < 2 || !formData.password || !formData.confirmPassword || formData.password !== formData.confirmPassword}
                                type="button"
                                className="btn-primary mt-2 h-10 w-full rounded-md text-sm font-medium shadow-none disabled:opacity-50"
                            >
                                {isLoading ? (
                                    <>
                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                        Saving...
                                    </>
                                ) : (
                                    'Complete Setup'
                                )}
                            </Button>
                        </div>
                    )}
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

export default Signup;
