import { AdminHeader } from './_components/AdminHeader'

export default function AdminMarketplaceLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-paper">
      <AdminHeader />
      <div className="container-wide pb-16 pt-6 sm:pt-10">{children}</div>
    </div>
  )
}
