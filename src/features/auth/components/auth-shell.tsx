import { forwardRef, useState } from "react";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import Link from "next/link";
import { Eye, EyeOff, UserLock, type LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

/* --------------------------------------------------------------- header ---- */

export const AuthHeader = ({ title, subtitle }: { title: string; subtitle: string }) => {
    return (
        <div className="flex items-center justify-center gap-4">
            <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-radian-primary text-white sm:size-16">
                <UserLock className="size-6 sm:size-7" />
            </span>
            <div>
                <h1 className="text-2xl font-bold text-radian-title sm:text-[28px]">{title}</h1>
                <p className="text-sm text-muted-foreground sm:text-[15px]">{subtitle}</p>
            </div>
        </div>
    );
};

/* ---------------------------------------------------------------- panel ---- */

export const AuthPanel = ({ title, children }: { title: string; children: ReactNode }) => {
    return (
        <div className="rounded-2xl bg-[#f5f5f6] p-5 sm:p-6">
            <h2 className="mb-4 text-[15px] font-semibold text-radian-title">{title}</h2>
            <div className="space-y-4">{children}</div>
        </div>
    );
};

/* -------------------------------------------------------------- divider ---- */

export const OrDivider = () => {
    return (
        <div className="relative flex items-center justify-center py-2 md:px-6 md:py-0">
            <span className="absolute inset-x-6 top-1/2 h-px bg-[#e4e4e7] md:inset-x-auto md:inset-y-6 md:left-1/2 md:h-auto md:w-px" />
            <span className="relative grid size-11 place-items-center rounded-full border border-[#e4e4e7] bg-white text-xs font-semibold text-muted-foreground">
                OR
            </span>
        </div>
    );
};

/* ------------------------------------------------------------ icon input ---- */

type IconInputProps = ComponentPropsWithoutRef<"input"> & {
    icon: LucideIcon;
    error?: string;
    isPassword?: boolean;
};

export const IconInput = forwardRef<HTMLInputElement, IconInputProps>(
    ({ icon: Icon, error, isPassword, className, ...props }, ref) => {
        const [ reveal, setReveal ] = useState(false);
        return (
            <div>
                <div className="relative">
                    <Icon className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-radian-primary" />
                    <input
                        ref={ref}
                        {...props}
                        type={isPassword ? (reveal ? "text" : "password") : props.type}
                        aria-invalid={Boolean(error)}
                        className={cn(
                            "h-12 w-full rounded-lg border border-[#e4e4e7] bg-white pl-10 pr-10 text-sm text-radian-title",
                            "placeholder:text-gray-400 focus:border-radian-primary focus:outline-none focus:ring-2 focus:ring-radian-primary/15",
                            error && "border-red-400 focus:border-red-400 focus:ring-red-100",
                            className,
                        )}
                    />
                    {isPassword && (
                        <button
                            type="button"
                            onClick={() => setReveal((v) => !v)}
                            aria-label={reveal ? "Hide password" : "Show password"}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-radian-primary"
                        >
                            {reveal ? <Eye className="size-4" /> : <EyeOff className="size-4" />}
                        </button>
                    )}
                </div>
                {error && <p className="mt-1.5 text-xs text-red-500">{error}</p>}
            </div>
        );
    },
);
IconInput.displayName = "IconInput";

/* -------------------------------------------------------- social footer ---- */

const GoogleMark = () => (
    <svg viewBox="0 0 24 24" className="size-6" aria-hidden="true">
        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.76h3.57c2.08-1.92 3.27-4.74 3.27-8.09Z" />
        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.76c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.15-4.53H2.17v2.84A11 11 0 0 0 12 23Z" />
        <path fill="#FBBC05" d="M5.85 14.1a6.6 6.6 0 0 1 0-4.2V7.06H2.17a11 11 0 0 0 0 9.88l3.68-2.84Z" />
        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1A11 11 0 0 0 2.17 7.06l3.68 2.84C6.71 7.3 9.14 5.38 12 5.38Z" />
    </svg>
);

export const SocialFooter = ({
    verb,
    prompt,
    linkLabel,
    linkHref,
}: {
    verb: string;
    prompt: string;
    linkLabel: string;
    linkHref: string;
}) => {
    return (
        <div className="mt-8">
            <div className="relative text-center">
                <span className="absolute inset-x-0 top-1/2 h-px bg-[#e4e4e7]" />
                <span className="relative bg-white px-4 text-sm text-muted-foreground">or {verb} with</span>
            </div>

            <div className="mt-5 flex justify-center">
                <button
                    type="button"
                    aria-label={`Continue with Google`}
                    className="grid size-11 place-items-center rounded-full transition-colors hover:bg-gray-50"
                >
                    <GoogleMark />
                </button>
            </div>

            <p className="mt-5 text-center text-sm text-radian-paragraph">
                {prompt}{" "}
                <Link href={linkHref} className="font-semibold text-radian-primary underline underline-offset-4">
                    {linkLabel}
                </Link>
            </p>
        </div>
    );
};
