
'use client'
import React from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { CheckCircle, Gem, Hammer, Phone, ShieldCheck, Star, Trophy, Wrench, Instagram, BookOpenText, GraduationCap, Clock8, Mail, MapPin, Sparkles, Image as ImageIcon, Video, MessageSquare } from 'lucide-react'

const BRAND = {
  name: 'Reis do Ouro — Escola de Ourivesaria',
  logo: '/logo-reis-do-ouro.png',
  whatsapp: 'https://wa.me/5565992963333',
  instagram: 'https://instagram.com/reisdoouromt',
  email: 'contato@reisdoouro.com.br',
  phoneText: '(65) 99296-3333',
  city: 'Cuiabá / Poconé – MT',
  goldClass: 'text-yellow-400',
  goldBg: 'bg-yellow-400',
  goldRing: 'ring-yellow-400',
}

const features = [
  { icon: <ShieldCheck className='h-5 w-5' />, title: 'Certificado de Conclusão', text: 'Emitido ao final de cada fase.' },
  { icon: <Hammer className='h-5 w-5' />, title: 'Prática Intensiva', text: 'Aulas mão na massa com ferramentas reais.' },
  { icon: <Clock8 className='h-5 w-5' />, title: '2 Aulas Semanais', text: 'Horários flexíveis.' },
  { icon: <Trophy className='h-5 w-5' />, title: 'Encaminhamento ao Trabalho', text: 'Parcerias com joalherias.' },
]

function Stars({ n = 5 }: { n?: number }) {
  return <div className='flex gap-1'>{Array.from({length:n}).map((_,i)=><Star key={i} className={'h-4 w-4 '+BRAND.goldClass+' fill-current'} />)}</div>
}

export default function Page(){
  return (
    <main className='min-h-screen bg-gradient-to-b from-black via-neutral-950 to-black text-neutral-100'>
      <header className='sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-black/40 border-b border-neutral-800'>
        <div className='mx-auto max-w-7xl px-4 py-3 flex items-center justify-between'>
          <a href='#' className='flex items-center gap-3'>
            <img src={BRAND.logo} alt={BRAND.name} className='h-8 w-8 object-contain'/>
            <span className='font-semibold text-base md:text-lg'>{BRAND.name}</span>
          </a>
          <nav className='hidden md:flex items-center gap-6 text-sm text-neutral-300'>
            <a href='#sobre' className='hover:text-white'>Sobre</a>
            <a href='#modulos' className='hover:text-white'>Módulos</a>
            <a href='#valores' className='hover:text-white'>Planos</a>
            <a href='#faq' className='hover:text-white'>FAQ</a>
            <a href='#contato' className='hover:text-white'>Contato</a>
          </nav>
          <div className='flex items-center gap-2'>
            <a href={BRAND.whatsapp} target='_blank' rel='noreferrer'>
              <Button className={'rounded-2xl '+BRAND.goldBg+' text-black hover:brightness-110'}>Inscreva-se</Button>
            </a>
          </div>
        </div>
      </header>

      <section className='relative overflow-hidden'>
        <div className='mx-auto max-w-7xl px-4 py-20 grid lg:grid-cols-2 gap-12 items-center'>
          <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:0.6}}>
            <Badge className={'mb-4 w-fit '+BRAND.goldBg+' text-black'}>Do Básico ao Avançado</Badge>
            <h1 className='text-4xl md:text-5xl font-extrabold tracking-tight leading-tight'>
              Curso de Ourives <span className={'inline-flex items-center gap-2 '+BRAND.goldClass}>profissional <Sparkles className='h-6 w-6' /></span>
            </h1>
            <p className='mt-4 text-lg text-neutral-300 max-w-prose'>
              Aprenda joalheria na prática, receba <strong className={'ml-1 '+BRAND.goldClass}>certificado</strong> e tenha
              <strong className={'ml-1 '+BRAND.goldClass}> encaminhamento ao trabalho</strong>.
            </p>
            <div className='mt-6 flex flex-wrap gap-3'>
              <a href={BRAND.whatsapp} target='_blank' rel='noreferrer'><Button className={'rounded-2xl '+BRAND.goldBg+' text-black hover:brightness-110'}>Quero me inscrever</Button></a>
              <a href='#modulos'><Button variant='outline' className='rounded-2xl border-neutral-700 text-neutral-200 hover:bg-neutral-900'>Ver conteúdo</Button></a>
              <a href={BRAND.instagram} target='_blank' rel='noreferrer'><Button variant='ghost' className='rounded-2xl gap-2 text-neutral-300 hover:text-white'><Instagram className={'h-5 w-5 '+BRAND.goldClass} /> @reisdoouromt</Button></a>
            </div>
            <div className='mt-8 grid grid-cols-2 md:grid-cols-4 gap-4'>
              {features.map((f,i)=> (
                <Card key={i} className='rounded-2xl shadow-sm bg-neutral-950 border-neutral-800'>
                  <CardContent className='p-4'>
                    <div className={'flex items-center gap-2 font-medium '+BRAND.goldClass}>{f.icon}{f.title}</div>
                    <p className='text-sm text-neutral-300 mt-1'>{f.text}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:0.7, delay:0.1}} className='relative'>
            <div className={'aspect-[4/3] rounded-3xl overflow-hidden ring-1 '+BRAND.goldRing+' shadow-[0_0_0_1px_rgba(0,0,0,0.6)]'}>
              <div className='h-full w-full grid place-items-center bg-neutral-900/90 text-white'>
                <div className='text-center p-6'>
                  <Video className={'h-10 w-10 mx-auto mb-3 '+BRAND.goldClass} />
                  <p className='text-lg font-medium'>Adicione um vídeo curto do curso em ação</p>
                  <p className='text-sm text-neutral-400'>Ou incorpore um iframe do YouTube/Vimeo</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id='valores' className='bg-neutral-950 border-y border-neutral-800'>
        <div className='mx-auto max-w-7xl px-4 py-16'>
          <h2 className={'text-3xl font-bold tracking-tight '+BRAND.goldClass}>Planos e Investimento</h2>
          <p className='text-neutral-300 mt-2'>Ajuste os valores conforme sua política comercial.</p>
          <div className='mt-8 grid md:grid-cols-3 gap-6'>
            {[
              {titulo:'Básico',preco:'12x R$ 199',detalhes:['8 semanas','2 aulas/semana','Certificado']},
              {titulo:'Intermediário',preco:'12x R$ 249',detalhes:['8 semanas','Cravação','Mentoria']},
              {titulo:'Completo (3 módulos)',preco:'12x R$ 349',detalhes:['24 semanas','Encaminhamento','Bônus: Marketing']},
            ].map((p,i)=>(
              <Card key={i} className='rounded-2xl shadow-sm bg-black border-neutral-800'>
                <CardHeader><CardTitle className='text-neutral-100 flex items-center justify-between'>{p.titulo} <span className={'px-2 py-0.5 text-xs rounded-full '+BRAND.goldBg+' text-black'}>Popular</span></CardTitle></CardHeader>
                <CardContent className='space-y-3'>
                  <div className={'text-3xl font-extrabold '+BRAND.goldClass}>{p.preco}</div>
                  <ul className='space-y-1 text-neutral-300'>
                    {p.detalhes.map((d,j)=>(<li key={j} className='flex gap-2'><CheckCircle className={'h-4 w-4 mt-1 '+BRAND.goldClass} /> {d}</li>))}
                  </ul>
                  <a href={BRAND.whatsapp} target='_blank' rel='noreferrer'><Button className={'w-full rounded-2xl '+BRAND.goldBg+' text-black hover:brightness-110'}>Matricular</Button></a>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id='faq' className='bg-neutral-950 border-b border-neutral-800'>
        <div className='mx-auto max-w-7xl px-4 py-16'>
          <h2 className={'text-3xl font-bold tracking-tight '+BRAND.goldClass}>Perguntas frequentes</h2>
          <Accordion>
            <AccordionItem>
              <AccordionTrigger>Preciso ter experiência prévia?</AccordionTrigger>
              <AccordionContent>Não. Começamos do zero no Módulo Básico e evoluímos até autoral.</AccordionContent>
            </AccordionItem>
            <AccordionItem>
              <AccordionTrigger>As ferramentas estão inclusas?</AccordionTrigger>
              <AccordionContent>Usamos a estrutura da escola. Indicamos kits pessoais conforme evolução.</AccordionContent>
            </AccordionItem>
            <AccordionItem>
              <AccordionTrigger>Existe material didático?</AccordionTrigger>
              <AccordionContent>Sim, PDF ilustrado com passo a passo e exercícios.</AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      <section id='contato' className='mx-auto max-w-7xl px-4 py-16'>
        <div className='grid lg:grid-cols-2 gap-10'>
          <div>
            <h2 className='text-3xl font-bold tracking-tight flex items-center gap-2'><Phone className={'h-7 w-7 '+BRAND.goldClass}/> Contato e matrícula</h2>
            <div className='mt-5 space-y-2 text-neutral-300'>
              <p className='flex items-center gap-2'><Phone className={'h-5 w-5 '+BRAND.goldClass}/> {BRAND.phoneText}</p>
              <p className='flex items-center gap-2'><Instagram className={'h-5 w-5 '+BRAND.goldClass}/> @reisdoouromt</p>
              <p className='flex items-center gap-2'><Mail className={'h-5 w-5 '+BRAND.goldClass}/> {BRAND.email}</p>
              <p className='flex items-center gap-2'><MapPin className={'h-5 w-5 '+BRAND.goldClass}/> {BRAND.city}</p>
            </div>
            <div className='mt-6 flex gap-3'>
              <a href={BRAND.whatsapp} target='_blank' rel='noreferrer'><Button className={BRAND.goldBg+' text-black rounded-2xl hover:brightness-110'}>Chamar no WhatsApp</Button></a>
            </div>
          </div>
          <Card className='rounded-2xl shadow-sm bg-neutral-950 border-neutral-800'>
            <CardHeader><CardTitle className='text-neutral-100'>Pré-matrícula</CardTitle></CardHeader>
            <CardContent className='space-y-3'>
              <div className='grid md:grid-cols-2 gap-3'>
                <Input placeholder='Nome completo'/>
                <Input placeholder='WhatsApp'/>
                <Input placeholder='E-mail'/>
                <Input placeholder='Cidade/UF'/>
              </div>
              <Textarea placeholder='Conte seu objetivo com o curso'/>
              <Button className={'rounded-2xl w-full '+BRAND.goldBg+' text-black hover:brightness-110'}>Enviar</Button>
              <p className='text-xs text-neutral-500'>*Integre com seu backend/Google Forms para receber inscrições.</p>
            </CardContent>
          </Card>
        </div>
      </section>

      <footer className='border-t border-neutral-800'>
        <div className='mx-auto max-w-7xl px-4 py-10 text-sm text-neutral-400 flex flex-col md:flex-row items-center justify-between gap-4'>
          <p>© {new Date().getFullYear()} Reis do Ouro — Escola de Ourivesaria. Todos os direitos reservados.</p>
          <div className='flex items-center gap-4'>
            <a href='#' className='hover:text-white'>Política de Privacidade</a>
            <a href='#' className='hover:text-white'>Termos de Uso</a>
          </div>
        </div>
      </footer>
    </main>
  )
}
