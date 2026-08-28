"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { Lock, Smartphone, User } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { CustomButton } from "@/components/custom-ui/custom-button";
import { CustomFormError } from "@/components/custom-ui/custom-form-error";
import { loginAction } from "@/features/auth/actions";
import { useAuthSuccess } from "@/features/auth/hooks/use-auth-utils";
import { signInFormSchema } from "@/features/auth/schemas";

import { AuthHeader, AuthPanel, IconInput, OrDivider, SocialFooter } from "./auth-shell";

type FormValues = z.infer<typeof signInFormSchema>;

export const SignInForm = () => {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<FormValues>({
        resolver: zodResolver(signInFormSchema),
        defaultValues: { phone: "", email: "", password: "", rememberMe: false },
    });

    const [ error, setError ] = useState<string | null>(null);
    const [ isPending, startTransition ] = useTransition();
    const onSuccess = useAuthSuccess();

    const onSubmit = (data: FormValues) => {
        startTransition(async () => {
            const response = await loginAction(data.email.trim(), data.password.trim());
            if (response.status === "success") {
                onSuccess({
                    accessToken: response.data.accessToken,
                    refreshToken: response.data.refreshToken,
                    user: response.data.user,
                });
            } else {
                setError(response.error || "Something went wrong");
            }
        });
    };

    return (
        <>
            <AuthHeader title="Welcome Back!" subtitle="Access your account securely" />

            <div className="mt-8 grid gap-4 md:grid-cols-[1fr_auto_1fr] md:gap-0">
                <AuthPanel title="Login With Mobile Number">
                    <IconInput
                        icon={Smartphone}
                        type="tel"
                        inputMode="tel"
                        placeholder="01XXXXXXXXX"
                        aria-label="Mobile number"
                        {...register("phone")}
                    />
                    <CustomButton
                        type="button"
                        className="h-12 w-full rounded-lg bg-radian-primary text-white hover:bg-[#5c1a7d]"
                    >
                        Send OTP
                    </CustomButton>
                </AuthPanel>

                <OrDivider />

                <AuthPanel title="Login With Credentials">
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                        <IconInput
                            icon={User}
                            type="text"
                            placeholder="Email or phone number"
                            aria-label="Email or phone number"
                            error={errors.email?.message}
                            {...register("email")}
                        />
                        <IconInput
                            icon={Lock}
                            isPassword
                            placeholder="Password"
                            aria-label="Password"
                            error={errors.password?.message}
                            {...register("password")}
                        />

                        <div className="flex items-center justify-between text-sm">
                            <label className="flex items-center gap-2 text-radian-paragraph">
                                <input
                                    type="checkbox"
                                    className="size-4 rounded border-[#cccccc] accent-[#470063]"
                                    {...register("rememberMe")}
                                />
                                Remember me
                            </label>
                            <Link
                                href="/auth/forgot-password"
                                className="font-medium text-radian-primary underline underline-offset-2"
                            >
                                Forgotten password?
                            </Link>
                        </div>

                        <CustomFormError message={error || undefined} />

                        <CustomButton
                            type="submit"
                            isLoading={isPending}
                            className="h-12 w-full rounded-lg bg-radian-primary text-white hover:bg-[#5c1a7d]"
                        >
                            Login
                        </CustomButton>
                    </form>
                </AuthPanel>
            </div>

            <SocialFooter
                verb="signin"
                prompt="Don't have any account?"
                linkLabel="Register account"
                linkHref="/auth/sign-up"
            />
        </>
    );
};
