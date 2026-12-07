import Link from "next/link";

export default function NotFound() {
  return (
    <section className="py-28">
      <div className="max-w-xl rounded-xl border border-border bg-bg-elev p-6 font-mono text-sm">
        <p>
          <span className="text-accent">vijay@portfolio</span>:<span className="text-sky-500">~</span>$ cd
          this-page
        </p>
        <p className="mt-1 text-red-500">bash: cd: this-page: No such file or directory</p>
        <p className="mt-4 text-muted">error 404: the page you&apos;re looking for doesn&apos;t exist.</p>
        <p className="mt-4">
          <span className="text-accent">vijay@portfolio</span>:<span className="text-sky-500">~</span>${" "}
          <Link href="/" className="cursor underline decoration-accent underline-offset-4 hover:text-accent">
            cd ~
          </Link>
        </p>
      </div>
    </section>
  );
}
