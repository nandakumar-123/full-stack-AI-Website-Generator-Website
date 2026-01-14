import Header from "../_components/Header";
import Footer from "../_components/Footer";

export default function Blog() {
    return (
        <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-grow max-w-7xl mx-auto px-4 py-16 w-full">
                <div className="text-center max-w-2xl mx-auto">
                    <h1 className="text-4xl font-bold mb-6">Our Blog</h1>
                    <p className="text-xl text-gray-600 mb-12">
                        Insights, updates, and tutorials on building websites with AI.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {[1, 2, 3].map((post) => (
                        <div key={post} className="border rounded-xl overflow-hidden hover:shadow-lg transition-shadow">
                            <div className="h-48 bg-gray-200"></div>
                            <div className="p-6">
                                <span className="text-blue-600 text-sm font-semibold">Web Development</span>
                                <h3 className="text-xl font-bold mt-2 mb-3">How AI is Changing Web Design</h3>
                                <p className="text-gray-600 text-sm mb-4">
                                    Discover the future of website creation and how you can leverage new tools.
                                </p>
                                <button className="text-blue-600 font-medium hover:underline">Read More</button>
                            </div>
                        </div>
                    ))}
                </div>
            </main>
            <Footer />
        </div>
    )
}
