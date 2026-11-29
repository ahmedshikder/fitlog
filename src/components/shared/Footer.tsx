import Image from "next/image";
import Link from "next/link";

const Footer = () => {
    return (
        <footer className="w-full">

            <div className="mx-auto flex text-lg w-full max-w-6xl flex-col items-center justify-between gap-4 px-4 py-6 sm:flex-row">
                <Link href="/" className="flex items-center gap-2 font-oswald">
                    <Image src="/assets/logo.png" alt="FitLog Logo" width={22} height={22}/>
                    FITLOG
                </Link>

                <p className="text-xs text-(var(--color-muted))">
                    © 2026 FitLog — Workout Library. Train hard, log honest.
                </p>

            </div>

        </footer>
    );
};

export default Footer;