export default function SectionContainer({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <section className="container mx-auto my-20 shadow-black">
      <section className="px-6 py-4">{children}</section>
    </section>
  );
}
