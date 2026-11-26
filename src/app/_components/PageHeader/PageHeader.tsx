import Link from "next/link";

export default function PageHeader({
  title,
  subtitle,
  icon,
}: {
  title: string;
  subtitle: string;
  icon: React.ReactNode;
}) {
  return (
    <section className="bg-gradient-to-r from-green-500 to-green-600 px-4 py-8 text-white">
      <div className="mx-auto max-w-[1200px]">
        <p className="mb-3 text-xs">
          <Link href="/">Home</Link> / {title}
        </p>
        <div className="flex items-center gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/20">{icon}</span>
          <div>
            <h1 className="text-2xl font-bold">{title}</h1>
            <p className="text-sm text-green-50">{subtitle}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
