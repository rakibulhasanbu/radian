"use client";

import { useState, useTransition } from "react";
import { AtSign, Lock, Smartphone, User } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { CustomButton } from "@/components/custom-ui/custom-button";
import { CustomFormError } from "@/components/custom-ui/custom-form-error";
import { registerAction } from "@/features/auth/actions";
import { useAuthSuccess } from "@/features/auth/hooks/use-auth-utils";
import { signUpFormSchema } from "@/features/auth/schemas";

import { AuthHeader, AuthPanel, IconInput, OrDivider, SocialFooter } from "./auth-shell";

type FormValues = z.infer<typeof signUpFormSchema>;

export const SignUpForm = () => {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<FormValues>({
        resolver: zodResolver(signUpFormSchema),
        defaultValues: { name: "", phone: "", email: "", password: "", confirmPassword: "" },
    });

    const [ error, setError ] = useState<string | null>(null);
    const [ isPending, startTransition ] = useTransition();
    const onSuccess = useAuthSuccess();

    const onSubmit = (data: FormValues) => {
        startTransition(async () => {
            const response = await registerAction({
                name: data.name.trim(),
                email: data.email.trim(),
                password: data.password.trim(),
            });
            if (response.status === "success") {
                onSuccess({
                    accessToken: response.data.accessToken,
                    refreshToken: response.data.refreshToken,
                    user: response.data.user,
                    path: "/auth/verify-email",
                });
            } else {
                setError(response.error || "Something went wrong");
            }
        });
    };

    return (
        <>
            <AuthHeader title="Create New Account" subtitle="Register to get started" />

            <div className="mt-8 grid gap-4 md:grid-cols-[1fr_auto_1fr] md:gap-0">
                <AuthPanel title="Register With Mobile Number">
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

                <AuthPanel title="Register With Credentials">
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                        <IconInput
                            icon={User}
                            type="text"
                            placeholder="Full name"
                            aria-label="Full name"
                            error={errors.name?.message}
                            {...register("name")}
                        />
                        <IconInput
                            icon={AtSign}
                            type="email"
                            placeholder="Email address"
                            aria-label="Email address"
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
                        <IconInput
                            icon={Lock}
                            isPassword
                            placeholder="Confirm password"
                            aria-label="Confirm password"
                            error={errors.confirmPassword?.message}
                            {...register("confirmPassword")}
                        />

                        <CustomFormError message={error || undefined} />

                        <CustomButton
                            type="submit"
                            isLoading={isPending}
                            className="h-12 w-full rounded-lg bg-radian-primary text-white hover:bg-[#5c1a7d]"
                        >
                            Create Account
                        </CustomButton>
                    </form>
                </AuthPanel>
            </div>

            <SocialFooter
                verb="signup"
                prompt="Already have an account?"
                linkLabel="Sign in"
                linkHref="/auth/sign-in"
            />
        </>
    );
};
