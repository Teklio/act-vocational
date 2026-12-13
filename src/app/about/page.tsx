import type { Metadata } from "next";
import Image from "next/image";
import { FaDownload } from "react-icons/fa";
import PageHeader from "@/components/PageHeader";
import FadeIn from "@/components/FadeIn";
import Watermark from "@/components/Watermark";
import SectionHeading from "@/components/SectionHeading";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "പ്രവർത്തന റിപ്പോർട്ട് – the activity report of ACT Vocational Rehabilitation Training Centre and Abhayam Charitable Trust, Edathanattukara, Palakkad.",
};

const PDF = "/documents/act-report-malayalam.pdf";

const founders = [
  {
    name: "Prof. P.P. Mohammed",
    role: "സ്ഥാപക ചെയർമാൻ",
    organization: "അഭയം ചാരിറ്റബിൾ ട്രസ്റ്റ് ACT [155/2005]",
    image: "/muhammed.jpeg",
    alt: "Prof. P.P. Mohammed, Founding Chairman of Abhayam Charitable Trust ACT [155/2005]",
  },
  {
    name: "P.P. Eanu",
    role: "സ്ഥാപക സെക്രട്ടറി",
    organization: "അഭയം ചാരിറ്റബിൾ ട്രസ്റ്റ് [ACT] എടത്തനാട്ടുകര",
    image: "/eenu.jpeg",
    alt: "P.P. Eanu, Founding Secretary of Abhayam Charitable Trust [ACT] Edathanattukara",
  },
];

const reportPhotos = [
  {
    src: "/about/report-1.jpg",
    width: 768,
    height: 1024,
    alt: "Programmes, felicitations and anniversary celebrations at ACT",
    aspect: "aspect-[3/4]",
  },
  {
    src: "/about/report-2.jpg",
    width: 1024,
    height: 1024,
    alt: "Guests honouring a portrait at the ACT centre",
    aspect: "aspect-square",
  },
];

const facts = [
  { k: "Founded", v: `${site.founded} (Abhayam Charitable Trust)` },
  { k: "Vocational centre & Pakal Veedu", v: "Started in 2021" },
  { k: "Members today", v: "77 (50 men, 27 women)" },
  { k: "At vocational centre", v: "25 trainees" },
  { k: "At Pakal Veedu", v: "Remaining members" },
  { k: "Chief functionary", v: `${site.manager}, Manager / Secretary` },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About us"
        title="Empowering lives since 2005"
        text="Abhayam Charitable Trust (ACT), Edathanattukara — our founders, our mission and our complete activity report."
      />

      {/* Founders */}
      <section className="relative isolate overflow-hidden bg-white py-14 sm:py-16">
        <Watermark />
        <div className="mx-auto max-w-[1840px] px-5 sm:px-10 lg:px-20">
          <SectionHeading
            eyebrow="Leadership"
            title="Our Founders"
            text="The visionaries who established Abhayam Charitable Trust in 2005."
          />

          <div className="mt-10 grid gap-6 lg:grid-cols-2 lg:gap-8">
            {founders.map((founder, idx) => (
              <FadeIn key={founder.name} delay={idx * 0.1}>
                <div className="group flex h-full flex-col items-center gap-6 rounded-3xl border border-brand/15 bg-white p-6 text-center shadow-lg shadow-brand/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand/10 sm:flex-row sm:items-center sm:p-8 sm:text-left">
                  <div className="relative h-48 w-48 shrink-0 overflow-hidden rounded-2xl bg-brand-soft p-1.5 shadow-md ring-1 ring-brand/15 sm:h-52 sm:w-52">
                    <div className="relative h-full w-full overflow-hidden rounded-xl">
                      <Image
                        src={founder.image}
                        alt={founder.alt}
                        fill
                        quality={90}
                        sizes="(min-width: 640px) 208px, 192px"
                        className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="mx-auto h-1 w-12 rounded-full bg-accent sm:mx-0" aria-hidden />
                    <h3 className="mt-4 text-2xl font-extrabold tracking-tight text-ink sm:text-[1.65rem]">
                      {founder.name}
                    </h3>
                    <p lang="ml" className="mt-2.5 text-base font-bold leading-relaxed text-brand sm:text-lg">
                      {founder.organization}
                    </p>
                    <p
                      lang="ml"
                      className="mt-3 inline-flex items-center rounded-full bg-accent-soft px-4 py-1.5 text-sm font-extrabold text-accent"
                    >
                      {founder.role}
                    </p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Activity Report & Right Column */}
      <div className="relative isolate overflow-hidden bg-brand-soft/60">
        <Watermark />
        <section className="mx-auto grid max-w-[1840px] gap-10 px-5 py-16 sm:px-10 lg:grid-cols-[1fr_420px] lg:px-20 xl:grid-cols-[1fr_480px]">
          {/* Malayalam report */}
          <FadeIn>
            <article lang="ml" className="rounded-3xl border border-brand/15 bg-white p-7 shadow-lg shadow-brand/5 sm:p-10">
              <h2 className="text-2xl font-extrabold sm:text-3xl">പ്രവർത്തന റിപ്പോർട്ട്</h2>
              <div className="mt-2 h-1 w-16 rounded bg-accent" aria-hidden />

              <div className="mt-8 space-y-6 text-lg leading-[2.05] text-ink/85 sm:text-xl sm:leading-[2.1]">
                <p>
                  എടത്തനാട്ടുകരയിലെ സാമൂഹ്യ സാംസ്കാരിക വിദ്യാഭ്യാസ മേഖലകളിൽ പ്രവർത്തിക്കുന്ന Prof. പി.പി
                  മുഹമ്മദ് ചെയർമാനായും പി.പി ഏനു സെക്രട്ടറിയായും Prof. പി.പി അഹമ്മദ് ട്രഷററായും 7 അംഗ
                  ഡയറക്ടർമാരുടെ നേതൃത്വത്തിൽ 2005-ൽ രൂപീകരിച്ച സംഘടനയാണ്{" "}
                  <strong className="text-brand">അഭയം ചാരിറ്റബിൾ ട്രസ്റ്റ്</strong> (രജി. നം. 155/2005).
                  സമൂഹത്തിൽ പിന്നോക്കം നിൽക്കുന്നവരെ മുൻനിരയിലേക്ക് കൊണ്ടുവരിക എന്ന ലക്ഷ്യത്തോടുകൂടി ട്രസ്റ്റ്
                  കഴിഞ്ഞ 20 വർഷമായി പ്രവർത്തിച്ചു വരുന്നു.
                </p>
                <p>
                  ട്രസ്റ്റിന്റെ കീഴിൽ 2021-ൽ ഭിന്നശേഷിക്കാർക്ക് വേണ്ടി എ.സി.ടി സ്ഥാപനങ്ങളായ{" "}
                  <strong className="text-brand">വൊക്കേഷണൽ റീഹാബിലിറ്റേഷൻ ട്രെയിനിംഗ് സെന്ററും പകൽവീടും</strong>{" "}
                  പ്രവർത്തനം ആരംഭിച്ചു. പകൽ വീടിന് ഓർഫനേജ് കൺട്രോൾ ബോർഡിന്റെ 2741/24 NO പ്രകാരം 100 പേർക്ക്
                  അംഗീകാരം ലഭിച്ചിട്ടുണ്ട്. കൂടാതെ ACT വൊക്കേഷണൽ റീഹാബിലിറ്റേഷൻ ട്രെയിനിംഗ് സെന്ററിന്
                  RPWD (Reg no. SJD3564/2025) അംഗീകാരവും ലഭിച്ചിട്ടുണ്ട്. ഇപ്പോൾ സ്ഥാപനത്തിൽ 50 പുരുഷന്മാരും
                  27 സ്ത്രീകളും അടക്കം 77 പേർ ഉണ്ട്. അതിൽ 25 പേർ ACT വൊക്കേഷണൽ റീഹാബിലിറ്റേഷൻ ട്രെയിനിംഗ്
                  സെന്ററിലും ബാക്കിയുള്ളവർ പകൽവീട്ടിലുമാണ്.
                </p>
                <p>
                  വൊക്കേഷണൽ ട്രെയിനറുടെ നേതൃത്വത്തിൽ ട്രെയിനീസിന് Crafts &amp; Stitching, Hand Embroidery
                  വർക്കുകൾ, ആഭരണനിർമാണം, ചവിട്ടി നിർമ്മാണം എന്നിവയിൽ പ്രത്യേക പരിശീലനം കൊടുക്കുന്നു. കൂടാതെ
                  ഫിനോയിൽ, സോപ്പുപൊടി, അച്ചാർ എന്നിവ ഉണ്ടാക്കുവാനും പരിശീലിപ്പിക്കുന്നു.
                </p>
                <p>
                  എടത്തനാട്ടുകര പാലിയേറ്റീവിലേക്ക് ഒരു ബോഡി ഫ്രീസർ സംഭാവന നൽകി ട്രസ്റ്റ് വികസന
                  പ്രവർത്തനങ്ങളിൽ പങ്കാളിയായി. സ്ഥാപനത്തിൽ പ്രമുഖരായ KSDAWC ചെയർമാൻ ജയഡാലി, ബഹു: വനം വകുപ്പ്
                  മന്ത്രി എ.കെ. ശശീന്ദ്രൻ, ആരോഗ്യ മന്ത്രി ബഹു: കെ. മുരളീധരൻ, മുഖ്യമന്ത്രിയായ വി.ഡി. സതീശൻ,
                  പാലക്കാട് സീനിയർ സിവിൽ പോലീസ് ഓഫീസർ ഫസലുൽറഹീം, മണ്ണാർക്കാട് എം.എൽ.എ.യും വിദ്യാഭ്യാസ
                  മന്ത്രിയുമായ അഡ്വ. എൻ. ഷംസുദീൻ കൂടാതെ പല പ്രമുഖരും പലതവണയായി സ്ഥാപനം
                  സന്ദർശിച്ചിട്ടുണ്ട്.
                </p>
              </div>

              <div className="mt-10 border-t border-brand/10 pt-6">
                <a
                  href={PDF}
                  download
                  className="inline-flex items-center gap-2.5 rounded-full bg-brand px-6 py-3 text-sm font-bold text-white shadow-md shadow-brand/20 transition hover:bg-brand-dark sm:text-base"
                >
                  <FaDownload aria-hidden /> Download Report (PDF)
                </a>
              </div>
            </article>
          </FadeIn>

          {/* Right column: Report images + At a glance + PDF download */}
          <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            <FadeIn delay={0.1}>
              <div className="rounded-3xl border border-brand/15 bg-white p-5 shadow-lg shadow-brand/5 sm:p-6">
                <h2 lang="ml" className="text-lg font-extrabold text-ink">
                  പ്രവർത്തന ചിത്രങ്ങൾ
                </h2>
                <div className="mt-4 space-y-4">
                  {reportPhotos.map((photo) => (
                    <div
                      key={photo.src}
                      className="overflow-hidden rounded-2xl border border-brand/10 bg-brand-soft/40 shadow-sm"
                    >
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        width={photo.width}
                        height={photo.height}
                        quality={90}
                        sizes="(min-width: 1280px) 432px, (min-width: 1024px) 372px, 90vw"
                        className={`${photo.aspect} w-full object-cover`}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.15}>
              <div className="rounded-3xl border border-brand/15 bg-white p-7 shadow-lg shadow-brand/5">
                <h2 className="text-lg font-extrabold">At a glance</h2>
                <dl className="mt-5 space-y-4">
                  {facts.map((f) => (
                    <div key={f.k} className="border-b border-brand/10 pb-4 last:border-0 last:pb-0">
                      <dt className="text-xs font-bold uppercase tracking-wider text-accent">{f.k}</dt>
                      <dd className="mt-1 font-semibold text-ink">{f.v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </FadeIn>
          </aside>
        </section>
      </div>
    </>
  );
}
