import React from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background text-on-background selection:bg-primary/30 min-h-screen">
      {/* TopAppBar */}
      <nav className="fixed top-0 w-full z-50 bg-[#131315]/70 backdrop-blur-md shadow-[0_32px_32px_rgba(197,160,89,0.06)]">
        <div className="flex justify-between items-center px-6 py-4 w-full max-w-7xl mx-auto">
          <div className="flex items-center gap-4">
            <button className="text-[#bac6ec] hover:opacity-80 transition-opacity">
              <span className="material-symbols-outlined">menu</span>
            </button>
          </div>
          <span className="text-2xl font-headline font-bold text-[#e9c176] tracking-widest">GANGHWA</span>
          <div className="flex items-center gap-4">
            <button className="text-[#bac6ec] hover:opacity-80 transition-opacity">
              <span className="material-symbols-outlined">search</span>
            </button>
          </div>
        </div>
      </nav>

      <main className="pb-24 pt-20">
        {/* Hero Section */}
        <section className="relative h-[80vh] w-full flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              alt="Ganghwa Dolmen at Sunset" 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAourqIlVIi52D-L458e4SKa7KoI19omRKsF8erdtdwoDpiJeKgeX3dyuz5W8oNALF4BNgm6JCBNcFRBTkRxttCNPDUdSP2uaMN7YFYd2ivZednqBq_dIkXyDKM6fZUAw5HzyqhqJimbD-9zy839xb4cbxYidlOL1lvD8WvuiNZ28AXbw7R__lQl-bb3BXnjy9apFOvsEDg-I6dbtll6nezdZyRcGJC5J3btW93aQXSIsYSVPYmFTS6hwk93QbTl5HoH1GXzaDZekw2" 
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/20 to-background"></div>
          </div>
          <div className="relative z-10 text-center px-6">
            <p className="text-primary font-label tracking-[0.2rem] text-sm mb-4 uppercase">The Royal Island</p>
            <h1 className="text-4xl md:text-7xl font-bold leading-tight mb-8">
              천년의 숨결, 강화
            </h1>
            <div className="w-12 h-[1px] bg-primary mx-auto mb-8"></div>
          </div>
          <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
            <span className="text-[10px] tracking-widest uppercase">Scroll to explore</span>
            <div className="w-[1px] h-12 bg-gradient-to-b from-primary to-transparent"></div>
          </div>
        </section>

        {/* Section 1: Historical Trails */}
        <section className="mt-12 px-6 lg:px-12">
          <div className="max-w-7xl mx-auto">
            <div className="flex justify-between items-end mb-12">
              <div>
                <span className="text-secondary text-xs font-label tracking-widest uppercase mb-2 block">Curation 01</span>
                <h2 className="text-3xl font-bold">역사의 발자취</h2>
              </div>
              <button className="text-primary font-label text-sm uppercase tracking-widest hover:opacity-70 transition-opacity">View All</button>
            </div>
            <div className="flex overflow-x-auto gap-6 pb-8 no-scrollbar -mx-6 px-6 lg:mx-0 lg:px-0">
              {/* Card 1 */}
              <div 
                className="flex-none w-72 md:w-96 group cursor-pointer"
                onClick={() => navigate('/history')}
              >
                <div className="relative h-80 mb-6 overflow-hidden rounded-sm">
                  <img 
                    alt="Goryeo Palace Site" 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAxykJDsLXq57IKumif93A04zfM4FCzyEctRfQFIknt4JDGZVsHT9pAaQ4TESethF4kYCHOQNjzqJtiDYt5DHhe-rpOu4T86kT5VgQjnay_lureh30lW24sPCDWnHYzkq8NrnV2tytn-ajuk6n7wS6P7seYuj3Nh3TXwNOQR4DQ8KzFDt76U_DSuUS1uXJi7AhUNH73hmnmqoLpN1SuR0Mki9J1xPe_lOLqQFNkPpxJrL53iHNCziUp65MVzOS1LPtxJRWZypRYWMIS" 
                  />
                  <div className="absolute inset-0 bg-background/20 group-hover:bg-background/10 transition-colors"></div>
                </div>
                <h3 className="text-xl font-bold mb-2">Goryeo Palace Site</h3>
                <p className="text-on-surface-variant font-body text-sm leading-relaxed line-clamp-2">
                  고려시대 몽골의 침략에 대항하기 위해 세워진 왕궁 터로 강화의 기개를 느낄 수 있습니다.
                </p>
              </div>
              {/* Card 2 */}
              <div className="flex-none w-72 md:w-96 group">
                <div className="relative h-80 mb-6 overflow-hidden rounded-sm">
                  <img 
                    alt="Gwangseongbo Fortress" 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuABDqLcM3EM_PEuNqLj-C_VTCNUyKRscZNrSzwt0yY9wlNNpoRHONP8sEhSLd5QKF2SwTTYi16dkIkehDLeoy4ria9hsyqq3Gz9IEYFNNM2OSc3qc8nzCb6HqvvltexGwjswawnof-a7mhI_6k0qFN-B3xYREdEnj5GFJ4C8skGm3SlLJwHyMon1Gz72vly_l7xd6Ma1PU559BgnwsP1KJLSax_A3gw5ZynmEEK3HddNL-I7AliT4rCxLck-zO8SJu3DHgJnwKodhio" 
                  />
                  <div className="absolute inset-0 bg-background/20 group-hover:bg-background/10 transition-colors"></div>
                </div>
                <h3 className="text-xl font-bold mb-2">Gwangseongbo Fortress</h3>
                <p className="text-on-surface-variant font-body text-sm leading-relaxed line-clamp-2">
                  신미양요의 가장 치열했던 격전지로 선조들의 숭고한 희생이 깃든 요새입니다.
                </p>
              </div>
              {/* Card 3 */}
              <div className="flex-none w-72 md:w-96 group">
                <div className="relative h-80 mb-6 overflow-hidden rounded-sm">
                  <img 
                    alt="Ganghwa Dolmen" 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuC-nVAQkpedsPm9CuLmRED_sSNfhhlPVkckpGk7SJaG4zYcRbd9nDzGKFq_M3mkazWPf5BY703zc1nsdcNDEIA63f_54p0w2x7fpXfYSMU3y4IUo8ryifxKDjjDEcFOZxuMPKkdbyzA-2qtZWYOcoR7vqxhJtFFB82hDXBOLSODjUwphLphgipKz3OYYnGKVU5KUxZLECFkT0HruwDjzFoaXp--ldzLlcMirWNCJWMcTYq5I8DIpH63kOmh8gNSsGKPmSJAqk5RquSu" 
                  />
                  <div className="absolute inset-0 bg-background/20 group-hover:bg-background/10 transition-colors"></div>
                </div>
                <h3 className="text-xl font-bold mb-2">Ganghwa Dolmen</h3>
                <p className="text-on-surface-variant font-body text-sm leading-relaxed line-clamp-2">
                  유네스코 세계문화유산으로 지정된 청동기 시대의 거석 문화의 정수를 보여줍니다.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Taste of Ganghwa */}
        <section className="mt-24 bg-surface-container-low py-24 px-6 lg:px-12">
          <div className="max-w-7xl mx-auto">
            <div className="mb-16 text-center">
              <span className="text-secondary text-xs font-label tracking-widest uppercase mb-2 block">Flavor Journey</span>
              <h2 className="text-4xl font-bold">강화의 맛</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
              <div className="md:col-span-8 relative aspect-[16/9] overflow-hidden group">
                <img 
                  alt="Ganghwa Ginseng" 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuANjbSJIe_QXxy06G87G5W-IfTggXDZzl4LowUb9qAhCAja8ezWaH8HI8xVo5lyT-nP3qMcaXMLEHsdQPVwJlwliqUP1qzbWT9_K-w_znVqFc5Di1e9xdT9vL3LdXMfvI-32luPMuuD7FordQ8qwAhKcP9iP9_Dt5Uz2bZHLd1-eUIauyMwp_c6I4h6FaWcG6R96SYsSEuGvqXRN7qf3mBzNrCxnA_ZBGF130ulm1HpMEUa1a-v93Bdpop6uTaFR4Q4HqIVSfy-HZ7Q" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-80"></div>
                <div className="absolute bottom-8 left-8">
                  <span className="text-primary font-label text-xs tracking-widest uppercase mb-2 block">Medicinal Heritage</span>
                  <h3 className="text-3xl font-bold">Ganghwa Ginseng</h3>
                  <p className="text-tertiary-fixed max-w-md mt-2 font-body text-sm">해풍과 안개가 빚어낸 세계 최고의 품질, 강화 고려인삼</p>
                </div>
              </div>
              <div className="md:col-span-4 flex flex-col gap-8">
                <div className="flex-1 relative overflow-hidden group">
                  <img 
                    alt="Turnip Kimchi" 
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDpIWf8UlAG9WwwyWT7v2h7VqnXpP1wq7qXRHEWUdTkTEAG5vfIi2KLvsUJIzxR6UbAg9nFclmMirdTcMR1B05A4-F9QN5tmZQyvSyC4_0Cx1odqUBBVuJrw8SAXMH_pxDt3izZeX8ceYzmCFTYi17g-gE3CnIRACZ1bfzjfreE216aqDw_qV6J8q1YZ8bDRKzdKi1NsJ1fDi6QISpYJuZCZ-A1n02JpykY88HBBYqIQvqc2U2B40mRCWa239sKQKrm2J9V8XDSFokj" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent"></div>
                  <div className="absolute bottom-6 left-6">
                    <h3 className="text-xl font-bold">Turnip Kimchi</h3>
                    <p className="text-primary text-xs font-label">강화 순무 김치</p>
                  </div>
                </div>
                <div className="flex-1 relative overflow-hidden group">
                  <img 
                    alt="Grilled Eel" 
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCcEMeSnvsCj53eDTCurRQhqJXGoWw_KKVHDwQmyWZ1clbNVEToexHQsgBXqVEGynqPD0wAs1EAZdNd_j6f313UINzNK4HRqfLFhF_6IlaffoFhYQOtmSAjrwpKyN8_tq7yBPvCMnzpHvWBriarc9BviOC1iwbksIAdOpFBIgUJS4BKh8rvHb0Ot5X9QAcu6anqVKaTEXl-gJRrIwuCx1nnIU3QdHJPdwUZpDvgbRqTF_jpCgvcnrw6NTwKpVK27QD2qdsq7eUqAVzC" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent"></div>
                  <div className="absolute bottom-6 left-6">
                    <h3 className="text-xl font-bold">Grilled Eel</h3>
                    <p className="text-primary text-xs font-label">강화 갯벌 장어</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Smart Guide (Map) */}
        <section className="mt-24 px-6 lg:px-12">
          <div className="max-w-7xl mx-auto">
            <div className="relative rounded-sm overflow-hidden bg-surface-container-highest h-[500px]">
              <div className="absolute inset-0 z-0">
                <img 
                  alt="Map Background" 
                  className="w-full h-full object-cover opacity-40 grayscale contrast-125" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDShxWRLPYaSOEWQwINxwkUgY0vqc2NcBAsdODx5gl2C2UMoD4NI0WKxMzqrqKVVyfikpEyA1cyW-zLSU05d-euefDpmB4Uo2_6gpwxRu6US9UXYg00rFflpk31urKyLUnyRTMpMLYzrBoVdwWe2967eEhckRKlOsZvOBXPoAA88dUsjdxpBKs75nc3NHn98SUyitRbVZ1xC8R-vruXgiIDyjcJC7eUbCrwhKWqtmfcpAl-c8r6esSJZwm1rRM6auSpf4nqmehxjAKf" 
                />
              </div>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 z-10">
                <div className="bg-background/60 backdrop-blur-xl p-8 max-w-lg shadow-2xl border border-white/5">
                  <h2 className="text-3xl font-bold mb-4">강화 스마트 가이드</h2>
                  <p className="text-on-surface-variant font-body mb-8 leading-relaxed">
                    현재 위치에서 가장 가까운 명소를 추천해 드립니다.<br/>길 안내 서비스를 시작해 보세요.
                  </p>
                  <button 
                    className="bg-primary text-on-primary px-8 py-4 flex items-center gap-3 mx-auto shadow-[0_32px_32px_rgba(197,160,89,0.2)] active:scale-95 transition-transform"
                    onClick={() => navigate('/map')}
                  >
                    <span className="material-symbols-outlined">map</span>
                    <span className="font-bold tracking-tight">구글 지도 길안내</span>
                  </button>
                </div>
              </div>
              <div className="absolute top-8 left-8 glass-panel px-4 py-2 flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
                <span className="text-[10px] font-label uppercase tracking-widest text-primary">Live Connection</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* BottomNavBar */}
      <nav className="fixed bottom-0 left-0 w-full flex justify-around items-center px-4 pt-3 pb-8 bg-background/80 backdrop-blur-xl z-50 border-t border-white/5">
        <button onClick={() => navigate('/')} className="flex flex-col items-center justify-center text-primary gap-1 transition-all active:scale-90 duration-300">
          <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>home</span>
          <span className="font-medium text-[10px] tracking-[0.05rem] uppercase">홈</span>
        </button>
        <button onClick={() => navigate('/history')} className="flex flex-col items-center justify-center text-on-surface/40 gap-1 hover:text-primary transition-all active:scale-90 duration-300">
          <span className="material-symbols-outlined">history_edu</span>
          <span className="font-medium text-[10px] tracking-[0.05rem] uppercase">역사</span>
        </button>
        <button onClick={() => navigate('/map')} className="flex flex-col items-center justify-center text-on-surface/40 gap-1 hover:text-primary transition-all active:scale-90 duration-300">
          <span className="material-symbols-outlined">map</span>
          <span className="font-medium text-[10px] tracking-[0.05rem] uppercase">지도</span>
        </button>
        <button onClick={() => navigate('/healing')} className="flex flex-col items-center justify-center text-on-surface/40 gap-1 hover:text-primary transition-all active:scale-90 duration-300">
          <span className="material-symbols-outlined">spa</span>
          <span className="font-medium text-[10px] tracking-[0.05rem] uppercase">힐링</span>
        </button>
      </nav>
    </div>
  );
};

export default Home;
