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
              <div aria-hidden="true" className="absolute top-3 bottom-3 left-3 w-0.5 bg-border md:left-1/2 md:-translate-x-1/2" />
              <div className="flex flex-col gap-12 md:gap-16">
                {timeline.map((entry, index) => {
                  const item = entry.data

                  return (
                  <article key={entry.slug} className="relative grid pl-10 md:grid-cols-2 md:pl-0">
                    <span
                      aria-hidden="true"
                      className="absolute top-2 left-3 size-4 -translate-x-1/2 rounded-full border-4 border-background bg-primary ring-2 ring-primary/20 md:left-1/2"
                    />
                    <div
                      className={
                        index % 2 === 0
                          ? 'md:col-start-1 md:pr-12 md:text-right'
                          : 'md:col-start-2 md:pl-12'
                      }
                    >
                      <p className="text-xs font-extrabold uppercase tracking-wider text-primary">{item.date}</p>
                      <h2 className="mt-2 font-heading text-lg font-extrabold leading-snug text-balance sm:text-xl">
                        {item.detail}
                      </h2>
                      <div className={index % 2 === 0 ? 'mt-4 md:ml-auto' : 'mt-4'}>
                        {item.image ? (
                          <div
                            className={
                              index % 2 === 0
                                ? 'ml-0 max-w-72 overflow-hidden rounded-2xl bg-muted md:ml-auto'
                                : 'max-w-72 overflow-hidden rounded-2xl bg-muted'
                            }
                          >
                            <Image
                              src={item.image}
                              alt={item.imageAlt || item.detail}
                              width={1000}
                              height={750}
                              className="aspect-[4/3] w-full object-cover"
                            />
                          </div>
                        ) : null}
                      </div>
                    </div>
                  </article>
                  )
                })}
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
