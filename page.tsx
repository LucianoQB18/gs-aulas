export default function LandingPageViolao() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white font-sans">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-zinc-800">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-500/20 via-transparent to-orange-700/20" />

        <div className="relative max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="inline-block bg-amber-500/20 text-amber-300 px-4 py-2 rounded-full text-sm mb-6 border border-amber-500/30">
              🎸 Plataforma Completa de Violão
            </span>

            <h1 className="text-5xl lg:text-7xl font-black leading-tight mb-6">
              Aprenda Violão do
              <span className="text-amber-400"> Zero ao Avançado</span>
            </h1>

            <p className="text-zinc-300 text-lg leading-relaxed mb-8 max-w-xl">
              Cursos completos com videoaulas práticas, exercícios, cifras e
              acompanhamento para você tocar suas músicas favoritas em poucas
              semanas.
            </p>

            <div className="flex flex-wrap gap-4 mb-10">
              <button className="bg-amber-500 hover:bg-amber-400 transition px-8 py-4 rounded-2xl text-black font-bold text-lg shadow-2xl shadow-amber-500/20">
                Começar Agora
              </button>

              <button className="border border-zinc-700 hover:border-zinc-500 transition px-8 py-4 rounded-2xl font-semibold text-zinc-200">
                Ver Aulas Grátis
              </button>
            </div>

            <div className="flex items-center gap-8 text-sm text-zinc-400">
              <div>
                <p className="text-2xl font-bold text-white">+5.000</p>
                <span>Alunos</span>
              </div>

              <div>
                <p className="text-2xl font-bold text-white">4.9★</p>
                <span>Avaliação</span>
              </div>

              <div>
                <p className="text-2xl font-bold text-white">120+</p>
                <span>Videoaulas</span>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="bg-zinc-900 border border-zinc-800 rounded-[32px] p-4 shadow-2xl shadow-black/40">
              <div className="aspect-video rounded-2xl overflow-hidden bg-gradient-to-br from-amber-500 to-orange-700 flex items-center justify-center relative">
                <div className="absolute inset-0 bg-black/30" />

                <button className="relative w-24 h-24 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/30 hover:scale-105 transition">
                  <div className="ml-1 w-0 h-0 border-l-[22px] border-l-white border-y-[14px] border-y-transparent" />
                </button>
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="font-bold text-xl">
                      Módulo 01 - Primeiros Acordes
                    </h3>
                    <p className="text-zinc-400">
                      Aula prática para iniciantes
                    </p>
                  </div>

                  <span className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-sm border border-green-500/30">
                    Ao Vivo
                  </span>
                </div>

                <div className="w-full bg-zinc-800 rounded-full h-2 overflow-hidden">
                  <div className="bg-amber-400 h-full w-[68%] rounded-full" />
                </div>

                <div className="flex justify-between mt-2 text-sm text-zinc-400">
                  <span>Progresso do Curso</span>
                  <span>68%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefícios */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black mb-4">
            Tudo que você precisa para aprender
          </h2>

          <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
            Uma plataforma moderna e completa para evoluir no violão no seu
            ritmo.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              title: "Videoaulas HD",
              desc: "Aulas gravadas em alta qualidade com câmera detalhada.",
              icon: "🎥",
            },
            {
              title: "Cifras e PDF",
              desc: "Materiais completos para acompanhar as aulas.",
              icon: "📄",
            },
            {
              title: "Suporte Exclusivo",
              desc: "Tire dúvidas diretamente com o professor.",
              icon: "💬",
            },
            {
              title: "Acesso Vitalício",
              desc: "Estude quando quiser sem mensalidade.",
              icon: "♾️",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 hover:border-amber-500/40 transition"
            >
              <div className="text-5xl mb-6">{item.icon}</div>
              <h3 className="text-xl font-bold mb-3">{item.title}</h3>
              <p className="text-zinc-400 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Cursos */}
      <section className="bg-zinc-900/50 border-y border-zinc-800">
        <div className="max-w-7xl mx-auto px-6 py-24">
          <div className="flex items-center justify-between flex-wrap gap-4 mb-14">
            <div>
              <h2 className="text-4xl font-black mb-2">Cursos Disponíveis</h2>
              <p className="text-zinc-400">
                Escolha seu nível e comece hoje mesmo.
              </p>
            </div>

            <button className="bg-white text-black px-6 py-3 rounded-2xl font-semibold hover:scale-105 transition">
              Ver Todos
            </button>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {[
              {
                level: "Iniciante",
                title: "Violão do Zero",
                lessons: "32 aulas",
                price: "R$ 97",
              },
              {
                level: "Intermediário",
                title: "Batidas e Ritmos",
                lessons: "48 aulas",
                price: "R$ 147",
              },
              {
                level: "Avançado",
                title: "Solo e Improviso",
                lessons: "64 aulas",
                price: "R$ 197",
              },
            ].map((course) => (
              <div
                key={course.title}
                className="bg-zinc-950 border border-zinc-800 rounded-[28px] overflow-hidden hover:-translate-y-2 transition duration-300"
              >
                <div className="h-52 bg-gradient-to-br from-amber-500 to-orange-700" />

                <div className="p-8">
                  <span className="text-amber-400 text-sm font-semibold">
                    {course.level}
                  </span>

                  <h3 className="text-2xl font-bold mt-2 mb-3">
                    {course.title}
                  </h3>

                  <p className="text-zinc-400 mb-8">{course.lessons}</p>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-zinc-500 text-sm">A partir de</p>
                      <p className="text-3xl font-black">{course.price}</p>
                    </div>

                    <button className="bg-amber-500 hover:bg-amber-400 transition text-black px-5 py-3 rounded-xl font-bold">
                      Comprar
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Depoimentos */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black mb-4">O que os alunos dizem</h2>

          <p className="text-zinc-400 text-lg">
            Mais de 5 mil pessoas aprendendo violão online.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {[
            "Nunca consegui aprender sozinho, agora já estou tocando na igreja.",
            "As aulas são muito bem explicadas e fáceis de acompanhar.",
            "Melhor investimento que fiz para aprender música.",
          ].map((review, index) => (
            <div
              key={index}
              className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8"
            >
              <div className="text-amber-400 text-2xl mb-4">★★★★★</div>
              <p className="text-zinc-300 leading-relaxed mb-6">“{review}”</p>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-500 to-orange-700" />

                <div>
                  <p className="font-semibold">Aluno {index + 1}</p>
                  <p className="text-zinc-500 text-sm">Plataforma Premium</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-6xl mx-auto px-6 pb-24">
        <div className="bg-gradient-to-r from-amber-500 to-orange-700 rounded-[40px] p-12 lg:p-16 text-black text-center shadow-2xl shadow-amber-500/20">
          <h2 className="text-4xl lg:text-5xl font-black mb-6">
            Comece hoje sua jornada no violão
          </h2>

          <p className="text-lg opacity-80 max-w-2xl mx-auto mb-10">
            Tenha acesso imediato às aulas e evolua no seu tempo.
          </p>

          <button className="bg-black text-white px-10 py-5 rounded-2xl text-lg font-bold hover:scale-105 transition">
            Quero Me Inscrever
          </button>
        </div>
      </section>
    </div>
  );
}
