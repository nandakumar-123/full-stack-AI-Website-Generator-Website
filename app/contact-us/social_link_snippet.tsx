
function SocialLink({ href, label }: { href: string, label: string }) {
    return (
        <a
            href={href}
            className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-xs font-medium text-gray-300 hover:bg-white/20 hover:text-white transition-all duration-300"
        >
            {label}
        </a>
    );
}
