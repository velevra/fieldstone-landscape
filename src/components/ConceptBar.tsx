/* Slim note above every page so no one mistakes this for a real company */
export default function ConceptBar() {
  return (
    <aside aria-label="About this website" className="bg-[#0b130e] text-[13px] text-[#c9d1c5]">
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-x-6 gap-y-1 px-5 py-2 sm:px-8">
        <p>
          <span className="text-white">Concept project.</span> Fieldstone is a fictional business, designed and built by
          Velevra.
        </p>
        <a href="https://velevra.com" className="text-white underline underline-offset-4">
          Visit Velevra
        </a>
      </div>
    </aside>
  );
}
