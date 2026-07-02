import Header from '@/components/header'
import { Fragment } from 'react'

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <>
      <Header />
      <main className="">{children}</main>
    </>
  )
}
