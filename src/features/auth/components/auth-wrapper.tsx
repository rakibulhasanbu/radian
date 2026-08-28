export const AuthWrapper = ({ children }: { children: React.ReactNode }) => {
    return (
        <div className="bg-white px-4 py-10 sm:py-14">
            <div className="mx-auto w-full max-w-5xl rounded-3xl bg-white p-5 shadow-[0_8px_60px_-15px_rgba(71,0,99,0.18)] ring-1 ring-black/5 sm:p-8 md:p-12">
                {children}
            </div>
        </div>
    );
};
