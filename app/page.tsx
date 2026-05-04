export default function Home() {
  return (
    <main className="bg-black text-white">

      {/* HERO */}
      <section className="min-h-screen flex flex-col justify-center items-center text-center px-6">
        <h1 className="text-6xl md:text-5xl font-bold mb-6">
          🌸 Gamami Portfolio 🌸
        </h1>
        <p className="text-gray-400 max-w-xl">
          감각적인 디자인과 사용자 경험을 만드는 UX 디자이너입니다.
        </p>
      </section>

      {/* ABOUT */}
      <section className="py-2 px-6 max-w-4xl mx-auto">
        <h2 className="text-3xl font-semibold mb-6">About</h2>
        <p className="text-gray-400 leading-relaxed">
          사용자 중심의 디자인을 통해 브랜드와 사용자 사이의
          의미 있는 경험을 만듭니다.
        </p>
      </section>

      {/* PROJECTS */}
      <section className="py-12 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-semibold mb-10">Projects</h2>

        <div className="grid md:grid-cols-3 gap-6">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="bg-gray-900 p-6 rounded-xl hover:scale-105 transition"
            >
              <h3 className="text-xl font-medium mb-2">
                Project {item}
              </h3>
              <p className="text-gray-400 text-sm">
                프로젝트 설명을 여기에 작성하세요.
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section className="py-12 px-6 text-center">
        <h2 className="text-3xl font-semibold mb-6">Contact</h2>
        <p className="text-gray-400 mb-4">
          협업 및 문의는 아래 이메일로 연락주세요.
        </p>
        <a
          href="mailto:qkrrkals@naver.com"
          className="underline hover:text-gray-300"
        >
          qkrrkals@naver.com
        </a>
      </section>

    </main>
  );
}