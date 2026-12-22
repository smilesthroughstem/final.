import type { Metadata } from 'next'
import Image from 'next/image'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { cms } from '@/lib/cms'

export const metadata: Metadata = {
  title: 'Projects | Smiles Through STEM',
  description: 'Follow the Smiles Through STEM project timeline and learn about the kits.',
}

export default async function ProjectsPage() {
  const timeline = (await cms.getEntries('projects')).sort((a, b) => a.data.order - b.data.order)
  const timelineRows = Array.from({ length: Math.ceil(timeline.length / 2) }, (_, row) =>
    timeline.slice(row * 2, row * 2 + 2),
  )

  return (
    <main>
      <section
        className="relative overflow-hidden bg-cover bg-center"
        style={{ backgroundImage: "url('https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_1641%20%281%29-VVabnDhSXKjWGp1YWiA2mJjybb7NR7.jpeg')" }}
      >
        <div className="absolute inset-0 bg-background/75" aria-hidden="true" />
        <div className="relative mx-auto max-w-6xl px-5 py-16 text-center sm:px-8 md:py-20">
          <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-primary">Our Work</p>
          <h1 className="mt-3 font-heading text-4xl font-extrabold tracking-tight text-balance sm:text-5xl">Projects</h1>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-24">
        <Tabs defaultValue="timeline" className="gap-10">
          <TabsList className="mx-auto h-auto rounded-full bg-muted p-1.5">
            <TabsTrigger value="timeline" className="rounded-full px-5 py-2.5 sm:px-8">Timeline</TabsTrigger>
            <TabsTrigger value="kits" className="rounded-full px-5 py-2.5 sm:px-8">About the Kits</TabsTrigger>
          </TabsList>
          <TabsContent value="timeline">
            <div className="relative mx-auto max-w-5xl">
              <div
                aria-hidden="true"
                className="absolute top-2 bottom-2 left-3 w-px bg-primary/30 sm:hidden"
              />
              <div className="space-y-8 sm:space-y-10">
                {timelineRows.map((row, rowIndex) => (
                  <div key={rowIndex} className="relative grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-8 sm:pt-10">
                    <div
                      aria-hidden="true"
                      className="absolute top-4 right-1/4 left-1/4 hidden h-px bg-primary/35 sm:block"
                    />
                    {row.map((entry) => {
                      const item = entry.data

                      return (
                        <article key={entry.slug} className="relative pl-8 sm:pl-0">
                          <span
                            aria-hidden="true"
                            className="absolute top-4 left-2 z-10 size-3 -translate-x-1/2 rounded-full border-2 border-background bg-primary ring-1 ring-primary/30 sm:top-[-1.55rem] sm:left-1/2"
                          />
                          <div className="flex min-h-36 overflow-hidden rounded-2xl border border-border/80 bg-background shadow-sm transition-shadow hover:shadow-md">
                            {item.image ? (
                              <div className="relative w-[38%] shrink-0 overflow-hidden bg-muted sm:w-[36%]">
                                <Image
                                  src={item.image}
                                  alt={item.imageAlt || item.detail}
                                  width={640}
                                  height={480}
                                  className="absolute inset-0 size-full object-cover"
                                />
                              </div>
                            ) : null}
                            <div className="flex min-w-0 flex-1 flex-col justify-center p-3 sm:p-4">
                              <p className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-primary sm:text-xs">
                                {item.date}
                              </p>
                              <h2 className="mt-1.5 font-heading text-sm font-extrabold leading-snug text-balance sm:text-base">
                                {item.detail}
                              </h2>
                              <div aria-hidden="true" className="mt-3 h-0.5 w-8 rounded-full bg-primary/35" />
                            </div>
                          </div>
                        </article>
                      )
                    })}
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>
          <TabsContent value="kits" className="min-h-72" aria-label="About the Kits content">
            <article className="mx-auto max-w-4xl rounded-3xl border border-border bg-background p-6 sm:p-8 md:p-10">
              <h2 className="font-heading text-3xl font-extrabold tracking-tight text-balance sm:text-4xl">
                Inside every STEM kit
              </h2>
              <p className="mt-6 text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
                Each STEM kit contains four hands-on experiments, an instructional pamphlet outlining the steps and lessons, and video tutorials accessible through scanning QR codes. The experiments expose the children to various STEM disciplines, including chemistry, computer science, engineering, and biotechnology. Past kits created and donated have included activities such as creating a DIY flashlight, designing chromatography flowers, and assembling a prosthetic hand.
              </p>
            </article>
          </TabsContent>
        </Tabs>
      </section>
    </main>
  )
}
