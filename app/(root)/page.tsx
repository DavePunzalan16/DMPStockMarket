import IMAGE from 'next/image'

const Home = () => {
  return (
    <div className="flex min-h-screen home-wrapper">
      <div className="home-content">
        <h1 className="home-title text-5xl font-bold mb-5">Welcome to My Stock Market App</h1>
        <p className="home-description text-lg mb-10">Track your favorite stocks and stay updated with the latest market trends.</p>
        <button className="home-button bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition duration-300">Get Started</button>
        <div className="home-image mt-10 flex justify-center">
          <IMAGE src="/favicon.ico" alt="Stock Market" width={200} height={100} />
        </div>
      </div>
    </div>
  )
}

export default Home