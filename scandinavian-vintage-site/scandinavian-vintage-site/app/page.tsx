'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Search, ShoppingBag, Mail, Phone, MapPin,
  ArrowRight, Instagram, Facebook, Heart
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';

const Img = ({ src, alt, className = '' }: { src: string; alt: string; className?: string }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img loading="lazy" src={src} alt={alt} className={`rounded-2xl shadow-sm object-cover ${className}`} />
);

const Section = ({
  id, eyebrow, title, lead, children
}: { id?: string; eyebrow?: string; title?: string; lead?: string; children: React.ReactNode }) => (
  <section id={id} className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
    {eyebrow && <div className="text-sm tracking-widest uppercase text-neutral-500 mb-3">{eyebrow}</div>}
    {title && <h2 className="text-3xl md:text-5xl font-semibold leading-tight tracking-tight mb-4">{title}</h2>}
    {lead && <p className="text-lg text-neutral-600 max-w-2xl mb-8">{lead}</p>}
    {children}
  </section>
);

const NavLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a href={href} className="text-sm font-medium text-neutral-700 hover:text-black transition">
    {children}
  </a>
);

export default function Page() {
  const [query, setQuery] = useState('');

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900">
      <header className="sticky top-0 z-50 backdrop-blur bg-white/80 border-b border-neutral-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-full bg-black" />
            <a href="#home" className="font-semibold tracking-tight">Scandinavian Vintage</a>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <NavLink href="#kollektioner">Kollektioner</NavLink>
            <NavLink href="#kuratering">Kuratering</NavLink>
            <NavLink href="#om">Om</NavLink>
            <NavLink href="#kontakt">Kontakt</NavLink>
          </nav>
          <div className="flex items-center gap-3">
            <div className="relative hidden sm:block">
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Søg efter møbler, årstal, designer…"
                className="pl-9 w-64"
              />
              <Search className="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500" />
            </div>
            <Button variant="ghost" size="icon" className="rounded-full">
              <ShoppingBag className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </header>

      <motion.section
        id="home"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 md:pt-24 pb-12 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <div className="text-sm tracking-widest uppercase text-neutral-500 mb-3">Ægte klassikere</div>
            <h1 className="text-4xl md:text-6xl font-semibold leading-tight tracking-tight mb-4">
              Skandinavisk vintage med karakter og sjæl
            </h1>
            <p className="text-lg text-neutral-600 mb-8 max-w-xl">
              Håndplukkede møbler og objekter fra 1940–1980 – kurateret for kvalitet, ærlighed og tidløshed. 
              Vi finder, restaurerer og formidler design, der holder.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button className="rounded-2xl h-11 px-6">Se nye fund</Button>
              <a href="#kontakt" className="h-11 px-6 inline-flex items-center gap-2 rounded-2xl border border-neutral-300 hover:border-neutral-400">
                Konsultation <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
          <div className="grid grid-cols-3 grid-rows-2 gap-3 md:gap-4">
            <Img className="col-span-2 row-span-2 h-72 md:h-96" alt="Lounge stol i teak" src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=1200&auto=format&fit=crop" />
            <Img className="h-36" alt="Keramik vase" src="https://images.unsplash.com/photo-1519710164239-da123dc03ef4?q=80&w=800&auto=format&fit=crop" />
            <Img className="h-36" alt="Spisebord i eg" src="https://images.unsplash.com/photo-1449247709967-d4461a6a6103?q=80&w=800&auto=format&fit=crop" />
          </div>
        </div>
      </motion.section>

      <Section
        id="kollektioner"
        eyebrow="Kollektioner"
        title="Sæsonens udvalgte"
        lead="Små, sammenhængende serier – hver med sin egen historie. Alle stykker er nøje gennemgået og klar til brug."
      >
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              title: "Nordic Lounge",
              img: "https://images.unsplash.com/photo-1540573133985-87b6da6d54a9?q=80&w=1200&auto=format&fit=crop",
              text: "Varm teak, organiske kurver og læderdetaljer."
            },
            {
              title: "Studio Keramik",
              img: "https://images.unsplash.com/photo-1523419409543-8f7f0ae2589b?q=80&w=1200&auto=format&fit=crop",
              text: "Unika vaser og skåle fra danske og svenske værksteder."
            },
            {
              title: "Spiseplads 1968",
              img: "https://images.unsplash.com/photo-1525450754258-0f04eeadba4e?q=80&w=1200&auto=format&fit=crop",
              text: "Massiv eg, enkle linjer og holdbare overflader."
            }
          ].map((c, i) => (
            <Card key={i} className="rounded-2xl overflow-hidden border-neutral-200">
              <CardHeader className="p-0">
                <Img src={c.img} alt={c.title} className="h-56 w-full" />
              </CardHeader>
              <CardContent className="p-6">
                <CardTitle className="mb-2">{c.title}</CardTitle>
                <p className="text-neutral-600 mb-4">{c.text}</p>
                <Button variant="outline" className="rounded-xl">Se kollektionen</Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>

      <Section
        id="kuratering"
        eyebrow="Vores tilgang"
        title="Ærlig kuratering"
        lead="Vi vælger kun det, vi selv ville leve med. Materialer, konstruktion og patina vurderes med respekt for originalen."
      >
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              title: "Oprindelse",
              text: "Dokumenteret historie når muligt – designer, producent og år."
            },
            {
              title: "Håndværk",
              text: "Restaurering udført nænsomt og reversibelt af fagfolk."
            },
            {
              title: "Bæredygtighed",
              text: "Vintage er den mest ærlige form for cirkularitet – køb mindre, men bedre."
            }
          ].map((f, i) => (
            <div key={i} className="p-6 bg-white rounded-2xl border border-neutral-200">
              <h3 className="font-semibold mb-2">{f.title}</h3>
              <p className="text-neutral-600">{f.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section
        id="om"
        eyebrow="Om os"
        title="Forankret i nordisk designkultur"
        lead="Scandinavian Vintage er skabt af kærlighed til de materialer og former, der har formet vores hjem i generationer."
      >
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <p className="text-neutral-700 leading-relaxed mb-4">
              Vi arbejder med opsøgning, vurdering og nænsom restaurering af møbler og objekter fra den skandinaviske modernisme. 
              Hvert fund gennemgår en kvalitetsproces, hvor vi dokumenterer detaljer og fastlægger en fair pris.
            </p>
            <ul className="space-y-2 text-neutral-700">
              <li className="flex items-start gap-3"><Heart className="h-5 w-5 mt-0.5" /> Personlig kuratering – ikke massevare</li>
              <li className="flex items-start gap-3"><MapPin className="h-5 w-5 mt-0.5" /> Showroom efter aftale i København</li>
              <li className="flex items-start gap-3"><ShoppingBag className="h-5 w-5 mt-0.5" /> Levering i hele Danmark (og internationalt efter aftale)</li>
            </ul>
          </div>
          <Img className="h-72 md:h-96" alt="Showroom" src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=1200&auto=format&fit=crop" />
        </div>
      </Section>

      <Section
        eyebrow="Nyhedsbrev"
        title="Få første adgang til nye fund"
        lead="Månedlige opdateringer – ingen spam. Kun udsøgte sager, historier og tips til pleje."
      >
        <div className="max-w-xl">
          <div className="flex gap-3">
            <Input placeholder="Din e-mail" className="h-11" />
            <Button className="h-11 px-6 rounded-2xl">Tilmeld</Button>
          </div>
          <p className="text-neutral-500 text-sm mt-3">Ved at tilmelde dig accepterer du vores privatlivspolitik.</p>
        </div>
      </Section>

      <Section id="kontakt" eyebrow="Kontakt" title="Lad os tale om dit projekt">
        <div className="grid md:grid-cols-3 gap-6">
          <div className="p-6 bg-white rounded-2xl border border-neutral-200">
            <div className="flex items-center gap-3 mb-2"><Mail className="h-5 w-5" /><strong>E-mail</strong></div>
            <a href="mailto:hej@scandinavianvintage.dk" className="text-neutral-700 hover:underline">hej@scandinavianvintage.dk</a>
          </div>
          <div className="p-6 bg-white rounded-2xl border border-neutral-200">
            <div className="flex items-center gap-3 mb-2"><Phone className="h-5 w-5" /><strong>Telefon</strong></div>
            <a href="tel:+4522334455" className="text-neutral-700 hover:underline">+45 22 33 44 55</a>
          </div>
          <div className="p-6 bg-white rounded-2xl border border-neutral-200">
            <div className="flex items-center gap-3 mb-2"><Instagram className="h-5 w-5" /><strong>Sociale medier</strong></div>
            <div className="flex gap-4">
              <a href="#" className="hover:underline">Instagram</a>
              <span>•</span>
              <a href="#" className="hover:underline">Facebook</a>
            </div>
          </div>
        </div>
      </Section>

      <footer className="border-t border-neutral-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-neutral-600">© {new Date().getFullYear()} Scandinavian Vintage. Alle rettigheder forbeholdes.</p>
          <nav className="flex items-center gap-6 text-sm">
            <a className="hover:underline" href="#">Handelsbetingelser</a>
            <a className="hover:underline" href="#">Privatliv</a>
            <a className="hover:underline" href="#">Cookiepolitik</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
