import React from 'react';

interface Language {
  name: string;
  icon: string;
  description: string;
}

const Languages: React.FC = () => {
  const languages: Language[] = [
    {
      name: 'Python',
      icon: '🐍',
      description: 'Automação, scripts e estudos de cibersegurança'
    },
    {
      name: 'JavaScript',
      icon: '📘',
      description: 'Aplicações web e estudos com React'
    },
    {
      name: 'C',
      icon: '⚙️',
      description: 'Fundamentos e programação de baixo nível'
    }
  ];

  return (
    <div className="h-screen flex flex-col items-center justify-center px-4 overflow-y-auto">
      <div className="w-full max-w-6xl">
        <div className="text-center mb-8 md:mb-12 animate-fadeInUp">
          <h2 className="text-4xl md:text-5xl font-mono font-normal text-white mb-4 tracking-wider">
            LINGUAGENS
          </h2>
          <p className="text-gray-400 text-sm font-mono">
            Linguagens que uso e estudo
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {languages.map((lang, index) => (
            <div
              key={index}
              className="glass-card p-6 border border-[#2a2a2a] hover:border-[#333333] transition-all duration-300 animate-slide-in-left"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{lang.icon}</span>
                  <div>
                    <h3 className="text-xl font-mono font-normal text-white">
                      {lang.name}
                    </h3>
                    <p className="text-xs text-gray-400 font-mono mt-1">
                      {lang.description}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Languages;

