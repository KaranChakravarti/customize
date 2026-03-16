import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  const user = await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: {},
    create: {
      name: 'Admin',
      email: 'admin@example.com',
    },
  })

  const services = [
    { name: 'Website Development' },
    { name: 'App Development' },
    { name: 'Graphic Design' },
    { name: 'SEO' },
    { name: 'Maintenance/AMC' },
  ]

  for (const svc of services) {
    await prisma.serviceCategory.upsert({
      where: { name: svc.name },
      update: {},
      create: {
        name: svc.name,
      },
    })
  }

  const projects = [
    {
      title: 'Modern E-commerce Platform',
      shortDescription: 'A comprehensive online shopping experience with real-time inventory and global payment integration.',
      projectType: 'Website',
      liveUrl: 'https://example.com',
      techStack: 'Next.js, Tailwind, Stripe',
      serviceCategory: 'E-commerce',
      isVisible: true,
      images: ['https://images.unsplash.com/photo-1760199789464-7d3989e22758'],
    },
    {
      title: 'Fitness Tracking Ecosystem',
      shortDescription: 'A mobile-first application designed for health enthusiasts to track workouts and nutrition across devices.',
      projectType: 'App',
      liveUrl: 'https://example.com',
      techStack: 'React Native, Firebase',
      serviceCategory: 'Health & Fitness',
      isVisible: true,
      images: ['https://images.unsplash.com/photo-1601972602237-8c79241e468b'],
    },
    {
      title: 'Corporate Brand Identity',
      shortDescription: 'A complete visual language overhaul for a leading technology consulting firm in Europe.',
      projectType: 'Graphic',
      liveUrl: 'https://example.com',
      techStack: 'Figma, Adobe Creative Suite',
      serviceCategory: 'Branding',
      isVisible: true,
      images: ['https://images.unsplash.com/photo-1571101628768-6bae026844b6'],
    },
  ]

  for (const project of projects) {
    await prisma.project.upsert({
      where: { title: project.title },
      update: project,
      create: project,
    })
  }

  const teamMembers = [
    { name: 'Rohit Sharma', role: 'Founder/CEO', bio: 'Growth-focused digital strategist', photoUrl: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91', isVisible: true },
    { name: 'Anjali Verma', role: 'Lead UI/UX Designer', bio: 'Designs delightful interfaces', photoUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2', isVisible: true },
  ]

  for (const member of teamMembers) {
    await prisma.teamMember.upsert({
      where: { name: member.name },
      update: member,
      create: member,
    })
  }

  const testimonials = [
    { author: 'Priya Shah', role: 'CEO, InnovateX', content: 'Fantastic service delivery with excellent communication.', isApproved: true },
    { author: 'Aman Patel', role: 'Product Manager', content: 'Delivered on time with outstanding quality.', isApproved: true },
  ]

  for (const testimonial of testimonials) {
    await prisma.testimonial.upsert({
      where: { content: testimonial.content },
      update: testimonial,
      create: testimonial,
    })
  }

  const leads = [
    { name: 'Vikram Singh', email: 'vikram@example.com', message: 'Need a website redesign', status: 'New' },
  ]

  for (const lead of leads) {
    await prisma.lead.upsert({
      where: { email: lead.email },
      update: lead,
      create: lead,
    })
  }

  console.log('Seeding complete')
  console.log({ user })
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
