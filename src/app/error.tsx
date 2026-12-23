"use client"

import Link from "next/link";
import SubmitButton from "@/src/common/ui/buttons/SubmitBt";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {

    return (
        <main dir="rtl" className="min-h-screen w-full flex items-center justify-center bg-page text-ink">

            <div className="flex flex-col items-center gap-6 w-[430px] max-md:w-[90%] bg-surface border border-border-subtle rounded-[24px] p-8 max-md:p-6 text-center shadow-card">

                <h1 className="font-bold text-[26px] text-ink">خطایی در سرور رخ داده است</h1>

                <form action={() => reset()} className="flex flex-col gap-3 w-full">
                    <SubmitButton subLabel="تلاش دوباره" />

                    <Link
                        href="/home"
                        className="whitespace-nowrap py-3 w-full rounded-[12px] font-medium text-center border border-border-default bg-surface text-ink transition-colors hover:bg-surface-subtle"
                    >
                        برگشت به صفحه خانه
                    </Link>
                </form>

            </div>
        </main>
    )
}
