import Header from "@/components/Header"

const layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <main className="min-h-screen flex flex-col text-gray-400">
        { /* Header po ito */}
        <Header />
        <div className="container mx-auto px-4 py-10">
            {children}
        </div>
    </main>
  )
}

export default layout